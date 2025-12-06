import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// ===========================
// AUTHENTICATION ROUTES
// ===========================

// Sign up new user
app.post("/make-server-525039a9/auth/signup", async (c) => {
  try {
    const { email, password, name, company } = await c.req.json();

    if (!email || !password) {
      return c.json({ error: 'Email and password are required' }, 400);
    }

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, company },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.error('Signup error:', error);
      return c.json({ error: error.message }, 400);
    }

    console.log('User created in auth:', data.user.id);

    // Create user profile with Free tier subscription
    try {
      await kv.set(`user:${data.user.id}`, {
        id: data.user.id,
        email,
        name,
        company,
        subscription: 'free',
        aiQuotaUsed: 0,
        aiQuotaLimit: 3,
        createdAt: new Date().toISOString(),
      });
      console.log('User profile created in KV store:', data.user.id);
    } catch (kvError: any) {
      console.error('KV store error while creating profile:', kvError);
      // Don't fail the signup if profile creation fails
      // Profile will be created on first login
    }

    return c.json({ user: data.user });
  } catch (err: any) {
    console.error('Signup error:', err);
    return c.json({ error: err.message || 'Signup failed' }, 500);
  }
});

// Helper function to verify user authentication
async function verifyAuth(authHeader: string | null) {
  if (!authHeader) {
    return { error: 'No authorization header', status: 401 };
  }

  const accessToken = authHeader.split(' ')[1];
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);

  if (error || !user) {
    return { error: 'Unauthorized', status: 401 };
  }

  return { user };
}

// ===========================
// USER PROFILE ROUTES
// ===========================

// Get current user profile
app.get("/make-server-525039a9/user/profile", async (c) => {
  const authResult = await verifyAuth(c.req.header('Authorization'));
  if (authResult.error) {
    return c.json({ error: authResult.error }, authResult.status);
  }

  try {
    const profile = await kv.get(`user:${authResult.user.id}`);
    if (!profile) {
      return c.json({ error: 'Profile not found' }, 404);
    }

    return c.json({ profile });
  } catch (err: any) {
    console.error('Error fetching profile:', err);
    return c.json({ error: err.message }, 500);
  }
});

// Update user profile
app.put("/make-server-525039a9/user/profile", async (c) => {
  const authResult = await verifyAuth(c.req.header('Authorization'));
  if (authResult.error) {
    return c.json({ error: authResult.error }, authResult.status);
  }

  try {
    const updates = await c.req.json();
    const currentProfile = await kv.get(`user:${authResult.user.id}`);

    if (!currentProfile) {
      return c.json({ error: 'Profile not found' }, 404);
    }

    const updatedProfile = { ...currentProfile, ...updates, id: authResult.user.id };
    await kv.set(`user:${authResult.user.id}`, updatedProfile);

    return c.json({ profile: updatedProfile });
  } catch (err: any) {
    console.error('Error updating profile:', err);
    return c.json({ error: err.message }, 500);
  }
});

// ===========================
// ITINERARY ROUTES
// ===========================

// Create new itinerary
app.post("/make-server-525039a9/itineraries", async (c) => {
  const authResult = await verifyAuth(c.req.header('Authorization'));
  if (authResult.error) {
    return c.json({ error: authResult.error }, authResult.status);
  }

  try {
    const itineraryData = await c.req.json();
    const itineraryId = crypto.randomUUID();

    const itinerary = {
      id: itineraryId,
      userId: authResult.user.id,
      ...itineraryData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await kv.set(`itinerary:${itineraryId}`, itinerary);
    
    // Add to user's itinerary list
    const userItineraries = await kv.get(`user:${authResult.user.id}:itineraries`) || [];
    userItineraries.push(itineraryId);
    await kv.set(`user:${authResult.user.id}:itineraries`, userItineraries);

    // If AI-generated, increment quota
    if (itineraryData.isAiGenerated) {
      const profile = await kv.get(`user:${authResult.user.id}`);
      if (profile) {
        profile.aiQuotaUsed = (profile.aiQuotaUsed || 0) + 1;
        await kv.set(`user:${authResult.user.id}`, profile);
      }
    }

    return c.json({ itinerary });
  } catch (err: any) {
    console.error('Error creating itinerary:', err);
    return c.json({ error: err.message }, 500);
  }
});

// Get all itineraries for user
app.get("/make-server-525039a9/itineraries", async (c) => {
  const authResult = await verifyAuth(c.req.header('Authorization'));
  if (authResult.error) {
    return c.json({ error: authResult.error }, authResult.status);
  }

  try {
    const itineraryIds = await kv.get(`user:${authResult.user.id}:itineraries`) || [];
    const itineraries = await Promise.all(
      itineraryIds.map((id: string) => kv.get(`itinerary:${id}`))
    );

    return c.json({ itineraries: itineraries.filter(Boolean) });
  } catch (err: any) {
    console.error('Error fetching itineraries:', err);
    return c.json({ error: err.message }, 500);
  }
});

// Get single itinerary
app.get("/make-server-525039a9/itineraries/:id", async (c) => {
  const authResult = await verifyAuth(c.req.header('Authorization'));
  if (authResult.error) {
    return c.json({ error: authResult.error }, authResult.status);
  }

  try {
    const itineraryId = c.req.param('id');
    const itinerary = await kv.get(`itinerary:${itineraryId}`);

    if (!itinerary) {
      return c.json({ error: 'Itinerary not found' }, 404);
    }

    // Check ownership
    if (itinerary.userId !== authResult.user.id) {
      return c.json({ error: 'Forbidden' }, 403);
    }

    return c.json({ itinerary });
  } catch (err: any) {
    console.error('Error fetching itinerary:', err);
    return c.json({ error: err.message }, 500);
  }
});

// Update itinerary
app.put("/make-server-525039a9/itineraries/:id", async (c) => {
  const authResult = await verifyAuth(c.req.header('Authorization'));
  if (authResult.error) {
    return c.json({ error: authResult.error }, authResult.status);
  }

  try {
    const itineraryId = c.req.param('id');
    const updates = await c.req.json();
    const itinerary = await kv.get(`itinerary:${itineraryId}`);

    if (!itinerary) {
      return c.json({ error: 'Itinerary not found' }, 404);
    }

    // Check ownership
    if (itinerary.userId !== authResult.user.id) {
      return c.json({ error: 'Forbidden' }, 403);
    }

    const updatedItinerary = {
      ...itinerary,
      ...updates,
      id: itineraryId,
      userId: authResult.user.id,
      updatedAt: new Date().toISOString(),
    };

    await kv.set(`itinerary:${itineraryId}`, updatedItinerary);

    return c.json({ itinerary: updatedItinerary });
  } catch (err: any) {
    console.error('Error updating itinerary:', err);
    return c.json({ error: err.message }, 500);
  }
});

// Delete itinerary
app.delete("/make-server-525039a9/itineraries/:id", async (c) => {
  const authResult = await verifyAuth(c.req.header('Authorization'));
  if (authResult.error) {
    return c.json({ error: authResult.error }, authResult.status);
  }

  try {
    const itineraryId = c.req.param('id');
    const itinerary = await kv.get(`itinerary:${itineraryId}`);

    if (!itinerary) {
      return c.json({ error: 'Itinerary not found' }, 404);
    }

    // Check ownership
    if (itinerary.userId !== authResult.user.id) {
      return c.json({ error: 'Forbidden' }, 403);
    }

    await kv.del(`itinerary:${itineraryId}`);

    // Remove from user's list
    const userItineraries = await kv.get(`user:${authResult.user.id}:itineraries`) || [];
    const filtered = userItineraries.filter((id: string) => id !== itineraryId);
    await kv.set(`user:${authResult.user.id}:itineraries`, filtered);

    return c.json({ success: true });
  } catch (err: any) {
    console.error('Error deleting itinerary:', err);
    return c.json({ error: err.message }, 500);
  }
});

// ===========================
// CLIENT ROUTES (CRM)
// ===========================

// Create client
app.post("/make-server-525039a9/clients", async (c) => {
  const authResult = await verifyAuth(c.req.header('Authorization'));
  if (authResult.error) {
    return c.json({ error: authResult.error }, authResult.status);
  }

  try {
    const clientData = await c.req.json();
    const clientId = crypto.randomUUID();

    const client = {
      id: clientId,
      userId: authResult.user.id,
      ...clientData,
      createdAt: new Date().toISOString(),
    };

    await kv.set(`client:${clientId}`, client);

    // Add to user's client list
    const userClients = await kv.get(`user:${authResult.user.id}:clients`) || [];
    userClients.push(clientId);
    await kv.set(`user:${authResult.user.id}:clients`, userClients);

    return c.json({ client });
  } catch (err: any) {
    console.error('Error creating client:', err);
    return c.json({ error: err.message }, 500);
  }
});

// Get all clients
app.get("/make-server-525039a9/clients", async (c) => {
  const authResult = await verifyAuth(c.req.header('Authorization'));
  if (authResult.error) {
    return c.json({ error: authResult.error }, authResult.status);
  }

  try {
    const clientIds = await kv.get(`user:${authResult.user.id}:clients`) || [];
    const clients = await Promise.all(
      clientIds.map((id: string) => kv.get(`client:${id}`))
    );

    return c.json({ clients: clients.filter(Boolean) });
  } catch (err: any) {
    console.error('Error fetching clients:', err);
    return c.json({ error: err.message }, 500);
  }
});

// Update client
app.put("/make-server-525039a9/clients/:id", async (c) => {
  const authResult = await verifyAuth(c.req.header('Authorization'));
  if (authResult.error) {
    return c.json({ error: authResult.error }, authResult.status);
  }

  try {
    const clientId = c.req.param('id');
    const updates = await c.req.json();
    const client = await kv.get(`client:${clientId}`);

    if (!client) {
      return c.json({ error: 'Client not found' }, 404);
    }

    if (client.userId !== authResult.user.id) {
      return c.json({ error: 'Forbidden' }, 403);
    }

    const updatedClient = { ...client, ...updates, id: clientId, userId: authResult.user.id };
    await kv.set(`client:${clientId}`, updatedClient);

    return c.json({ client: updatedClient });
  } catch (err: any) {
    console.error('Error updating client:', err);
    return c.json({ error: err.message }, 500);
  }
});

// Delete client
app.delete("/make-server-525039a9/clients/:id", async (c) => {
  const authResult = await verifyAuth(c.req.header('Authorization'));
  if (authResult.error) {
    return c.json({ error: authResult.error }, authResult.status);
  }

  try {
    const clientId = c.req.param('id');
    const client = await kv.get(`client:${clientId}`);

    if (!client) {
      return c.json({ error: 'Client not found' }, 404);
    }

    if (client.userId !== authResult.user.id) {
      return c.json({ error: 'Forbidden' }, 403);
    }

    await kv.del(`client:${clientId}`);

    const userClients = await kv.get(`user:${authResult.user.id}:clients`) || [];
    const filtered = userClients.filter((id: string) => id !== clientId);
    await kv.set(`user:${authResult.user.id}:clients`, filtered);

    return c.json({ success: true });
  } catch (err: any) {
    console.error('Error deleting client:', err);
    return c.json({ error: err.message }, 500);
  }
});

// ===========================
// SUPPLIER ROUTES
// ===========================

// Create supplier
app.post("/make-server-525039a9/suppliers", async (c) => {
  const authResult = await verifyAuth(c.req.header('Authorization'));
  if (authResult.error) {
    return c.json({ error: authResult.error }, authResult.status);
  }

  try {
    const supplierData = await c.req.json();
    const supplierId = crypto.randomUUID();

    const supplier = {
      id: supplierId,
      userId: authResult.user.id,
      ...supplierData,
      createdAt: new Date().toISOString(),
    };

    await kv.set(`supplier:${supplierId}`, supplier);

    const userSuppliers = await kv.get(`user:${authResult.user.id}:suppliers`) || [];
    userSuppliers.push(supplierId);
    await kv.set(`user:${authResult.user.id}:suppliers`, userSuppliers);

    return c.json({ supplier });
  } catch (err: any) {
    console.error('Error creating supplier:', err);
    return c.json({ error: err.message }, 500);
  }
});

// Get all suppliers
app.get("/make-server-525039a9/suppliers", async (c) => {
  const authResult = await verifyAuth(c.req.header('Authorization'));
  if (authResult.error) {
    return c.json({ error: authResult.error }, authResult.status);
  }

  try {
    const supplierIds = await kv.get(`user:${authResult.user.id}:suppliers`) || [];
    const suppliers = await Promise.all(
      supplierIds.map((id: string) => kv.get(`supplier:${id}`))
    );

    return c.json({ suppliers: suppliers.filter(Boolean) });
  } catch (err: any) {
    console.error('Error fetching suppliers:', err);
    return c.json({ error: err.message }, 500);
  }
});

// Update supplier
app.put("/make-server-525039a9/suppliers/:id", async (c) => {
  const authResult = await verifyAuth(c.req.header('Authorization'));
  if (authResult.error) {
    return c.json({ error: authResult.error }, authResult.status);
  }

  try {
    const supplierId = c.req.param('id');
    const updates = await c.req.json();
    const supplier = await kv.get(`supplier:${supplierId}`);

    if (!supplier) {
      return c.json({ error: 'Supplier not found' }, 404);
    }

    if (supplier.userId !== authResult.user.id) {
      return c.json({ error: 'Forbidden' }, 403);
    }

    const updatedSupplier = { ...supplier, ...updates, id: supplierId, userId: authResult.user.id };
    await kv.set(`supplier:${supplierId}`, updatedSupplier);

    return c.json({ supplier: updatedSupplier });
  } catch (err: any) {
    console.error('Error updating supplier:', err);
    return c.json({ error: err.message }, 500);
  }
});

// Delete supplier
app.delete("/make-server-525039a9/suppliers/:id", async (c) => {
  const authResult = await verifyAuth(c.req.header('Authorization'));
  if (authResult.error) {
    return c.json({ error: authResult.error }, authResult.status);
  }

  try {
    const supplierId = c.req.param('id');
    const supplier = await kv.get(`supplier:${supplierId}`);

    if (!supplier) {
      return c.json({ error: 'Supplier not found' }, 404);
    }

    if (supplier.userId !== authResult.user.id) {
      return c.json({ error: 'Forbidden' }, 403);
    }

    await kv.del(`supplier:${supplierId}`);

    const userSuppliers = await kv.get(`user:${authResult.user.id}:suppliers`) || [];
    const filtered = userSuppliers.filter((id: string) => id !== supplierId);
    await kv.set(`user:${authResult.user.id}:suppliers`, filtered);

    return c.json({ success: true });
  } catch (err: any) {
    console.error('Error deleting supplier:', err);
    return c.json({ error: err.message }, 500);
  }
});

// ===========================
// SUBSCRIPTION & QUOTA
// ===========================

// Update subscription tier
app.post("/make-server-525039a9/subscription/update", async (c) => {
  const authResult = await verifyAuth(c.req.header('Authorization'));
  if (authResult.error) {
    return c.json({ error: authResult.error }, authResult.status);
  }

  try {
    const { subscription } = await c.req.json();
    
    if (!['free', 'pro', 'agency'].includes(subscription)) {
      return c.json({ error: 'Invalid subscription tier' }, 400);
    }

    const profile = await kv.get(`user:${authResult.user.id}`);
    if (!profile) {
      return c.json({ error: 'Profile not found' }, 404);
    }

    // Set quota limits based on tier
    let aiQuotaLimit = 3; // free
    if (subscription === 'pro') aiQuotaLimit = 50;
    if (subscription === 'agency') aiQuotaLimit = -1; // unlimited

    profile.subscription = subscription;
    profile.aiQuotaLimit = aiQuotaLimit;
    
    await kv.set(`user:${authResult.user.id}`, profile);

    return c.json({ profile });
  } catch (err: any) {
    console.error('Error updating subscription:', err);
    return c.json({ error: err.message }, 500);
  }
});

// Check AI quota before generation
app.get("/make-server-525039a9/subscription/quota", async (c) => {
  const authResult = await verifyAuth(c.req.header('Authorization'));
  if (authResult.error) {
    return c.json({ error: authResult.error }, authResult.status);
  }

  try {
    const profile = await kv.get(`user:${authResult.user.id}`);
    if (!profile) {
      return c.json({ error: 'Profile not found' }, 404);
    }

    const canGenerate = profile.aiQuotaLimit === -1 || 
                       (profile.aiQuotaUsed || 0) < profile.aiQuotaLimit;

    return c.json({
      subscription: profile.subscription,
      aiQuotaUsed: profile.aiQuotaUsed || 0,
      aiQuotaLimit: profile.aiQuotaLimit,
      canGenerate,
    });
  } catch (err: any) {
    console.error('Error checking quota:', err);
    return c.json({ error: err.message }, 500);
  }
});

// Health check endpoint
app.get("/make-server-525039a9/health", (c) => {
  return c.json({ status: "ok" });
});

Deno.serve(app.fetch);
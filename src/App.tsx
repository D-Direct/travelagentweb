import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { router } from './routes';
import { useEffect } from 'react';

// Re-export Screen type for backward compatibility
export type { Screen } from './utils/navigation';

const queryClient = new QueryClient();

export default function App() {
  // Suppress MetaMask and other browser extension errors
  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      if (
        event.message?.includes('MetaMask') ||
        event.message?.includes('ethereum') ||
        event.message?.includes('web3')
      ) {
        event.preventDefault();
        event.stopPropagation();
        return true;
      }
    };

    window.addEventListener('error', handleError, true);
    return () => window.removeEventListener('error', handleError, true);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </QueryClientProvider>
  );
}
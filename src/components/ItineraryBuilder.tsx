import { useState } from "react";
import { Sidebar } from "./Sidebar";
import {
  Save,
  Eye,
  Download,
  Share2,
  Plus,
  GripVertical,
  Clock,
  MapPin,
  Hotel,
  Utensils,
  Car,
  Camera,
  DollarSign,
  Edit,
  Trash2,
  Map as MapIcon,
  Calculator,
  FileText,
  X,
  CheckCircle2,
} from "lucide-react";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { GoogleMap } from "./GoogleMap";
import { apiCall } from "../utils/supabase/client";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from '@tanstack/react-query';
import { itineraryService, accommodationService, transportService, restaurantService, activityService } from '../services/api';

interface Activity {
  id: number;
  time: string;
  type:
    | "accommodation"
    | "transport"
    | "activity"
    | "meal"
    | "free";
  title: string;
  description: string;
  cost: number;
  status: "confirmed" | "pending" | "cancelled";
  dayId: number;
  supplierId?: number;
}

interface Supplier {
  id: number;
  name: string;
  type: "accommodation" | "transport" | "activity" | "meal";
  location?: string;
  rating?: number;
}

interface Day {
  day: number;
  date: string;
  title: string;
}

interface DraggableActivityProps {
  activity: Activity;
  index: number;
  onEdit: (activity: Activity) => void;
  onDelete: (id: number) => void;
  moveActivity: (dragIndex: number, hoverIndex: number) => void;
  getActivityIcon: (type: string) => any;
  getActivityColor: (type: string) => string;
}

function DraggableActivity({
  activity,
  index,
  onEdit,
  onDelete,
  moveActivity,
  getActivityIcon,
  getActivityColor,
}: DraggableActivityProps) {
  const Icon = getActivityIcon(activity.type);

  const [{ isDragging }, drag] = useDrag({
    type: "ACTIVITY",
    item: { index, activity },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: "ACTIVITY",
    hover: (draggedItem: {
      index: number;
      activity: Activity;
    }) => {
      if (draggedItem.index !== index) {
        moveActivity(draggedItem.index, index);
        draggedItem.index = index;
      }
    },
  });

  return (
    <div
      ref={(node) => { drag(drop(node)); }}
      className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
      style={{ opacity: isDragging ? 0.5 : 1, cursor: "move" }}
    >
      <div className="flex gap-4">
        <div className="flex flex-col items-center">
          <div className="text-gray-400 hover:text-gray-600">
            <GripVertical className="w-5 h-5" />
          </div>
          <div className="w-px h-full bg-gray-200 my-2"></div>
        </div>

        <div
          className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${getActivityColor(activity.type)}`}
        >
          <Icon className="w-6 h-6" />
        </div>

        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-gray-900">
                  {activity.title}
                </span>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    activity.status === "confirmed"
                      ? "bg-green-100 text-green-700"
                      : activity.status === "pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                  }`}
                >
                  {activity.status}
                </span>
              </div>
              <p className="text-gray-600">
                {activity.description}
              </p>
            </div>
            <div className="flex items-center gap-2 ml-4">
              <button
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
                onClick={() => onEdit(activity)}
              >
                <Edit className="w-4 h-4" />
              </button>
              <button
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                onClick={() => onDelete(activity.id)}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-6 text-gray-600">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{activity.time}</span>
            </div>
            <div className="flex items-center gap-1">
              <DollarSign className="w-4 h-4" />
              <span>${activity.cost}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ItineraryBuilderContent() {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const { data: itinerary, isLoading } = useQuery({
    queryKey: ['itinerary', id],
    queryFn: () => itineraryService.getItinerary(id!),
    enabled: !!id
  });

  const [selectedDay, setSelectedDay] = useState(1);
  const [showRightPanel, setShowRightPanel] = useState<
    "map" | "cost" | null
  >("cost");
  const [editingActivity, setEditingActivity] =
    useState<Activity | null>(null);

  if (isLoading) return <div>Loading itinerary...</div>;
  // Note: We are not fully replacing the local state with the fetched data yet
  // because the component logic is complex and relies on local state 'activityList'
  // Ideally, we would sync 'activityList' with 'itinerary.itinerary_items'

  // Mock Supplier Database
  const suppliers: Supplier[] = [
    // Accommodations
    {
      id: 1,
      name: "Paradise Island Resort",
      type: "accommodation",
      location: "Maldives",
      rating: 5,
    },
    {
      id: 2,
      name: "Sunset Beach Hotel",
      type: "accommodation",
      location: "Maldives",
      rating: 4,
    },
    {
      id: 3,
      name: "Ocean View Villa",
      type: "accommodation",
      location: "Maldives",
      rating: 5,
    },
    {
      id: 4,
      name: "Coral Reef Resort",
      type: "accommodation",
      location: "Maldives",
      rating: 4,
    },

    // Transport
    {
      id: 11,
      name: "Island Transfers Ltd",
      type: "transport",
      location: "Maldives",
      rating: 5,
    },
    {
      id: 12,
      name: "Speedboat Services",
      type: "transport",
      location: "Maldives",
      rating: 4,
    },
    {
      id: 13,
      name: "Seaplane Adventures",
      type: "transport",
      location: "Maldives",
      rating: 5,
    },
    {
      id: 14,
      name: "Private Yacht Charter",
      type: "transport",
      location: "Maldives",
      rating: 5,
    },

    // Activities
    {
      id: 21,
      name: "Diving Center Maldives",
      type: "activity",
      location: "Maldives",
      rating: 5,
    },
    {
      id: 22,
      name: "Water Sports Paradise",
      type: "activity",
      location: "Maldives",
      rating: 4,
    },
    {
      id: 23,
      name: "Spa & Wellness Center",
      type: "activity",
      location: "Maldives",
      rating: 5,
    },
    {
      id: 24,
      name: "Island Excursions",
      type: "activity",
      location: "Maldives",
      rating: 4,
    },

    // Meals/Restaurants
    {
      id: 31,
      name: "Oceanfront Restaurant",
      type: "meal",
      location: "Maldives",
      rating: 5,
    },
    {
      id: 32,
      name: "Sunset Grill",
      type: "meal",
      location: "Maldives",
      rating: 4,
    },
    {
      id: 33,
      name: "Beach BBQ Catering",
      type: "meal",
      location: "Maldives",
      rating: 5,
    },
    {
      id: 34,
      name: "Fine Dining Restaurant",
      type: "meal",
      location: "Maldives",
      rating: 5,
    },
  ];

  // Check if there's AI generated data
  const generatedData = (window as any).generatedItinerary;

  const defaultActivities: Activity[] = [
    {
      id: 1,
      time: "10:00 AM",
      type: "transport",
      title: "Airport Transfer",
      description:
        "Pick up from Velana International Airport to Resort",
      cost: 250,
      status: "confirmed",
      dayId: 1,
    },
    {
      id: 2,
      time: "12:00 PM",
      type: "accommodation",
      title: "Check-in at Paradise Island Resort",
      description:
        "Overwater Villa with Private Pool • 4 nights",
      cost: 3200,
      status: "confirmed",
      dayId: 1,
    },
    {
      id: 3,
      time: "02:00 PM",
      type: "meal",
      title: "Welcome Lunch",
      description: "Beachfront Restaurant - Seafood Buffet",
      cost: 80,
      status: "confirmed",
      dayId: 1,
    },
    {
      id: 4,
      time: "04:00 PM",
      type: "free",
      title: "Free Time",
      description: "Relax at resort, explore facilities",
      cost: 0,
      status: "confirmed",
      dayId: 1,
    },
    {
      id: 5,
      time: "07:00 PM",
      type: "meal",
      title: "Sunset Dinner",
      description: "Private Beach Dining Experience",
      cost: 150,
      status: "pending",
      dayId: 1,
    },
  ];

  const defaultDays: Day[] = [
    { day: 1, date: "Dec 15", title: "Arrival in Maldives" },
    { day: 2, date: "Dec 16", title: "Island Exploration" },
    { day: 3, date: "Dec 17", title: "Water Activities" },
    { day: 4, date: "Dec 18", title: "Spa & Relaxation" },
    { day: 5, date: "Dec 19", title: "Departure" },
  ];

  const [activityList, setActivityList] = useState<Activity[]>(
    generatedData?.activities || defaultActivities,
  );

  const [days, setDays] = useState<Day[]>(
    generatedData?.days || defaultDays,
  );

  const [itineraryTitle, setItineraryTitle] = useState(
    generatedData?.title || "Maldives Honeymoon Package",
  );

  // Fetch Master Data
  const { data: accommodations } = useQuery({
    queryKey: ['accommodations'],
    queryFn: accommodationService.getAccommodations
  });

  const { data: transportProviders } = useQuery({
    queryKey: ['transportProviders'],
    queryFn: transportService.getTransportProviders
  });

  const { data: restaurants } = useQuery({
    queryKey: ['restaurants'],
    queryFn: restaurantService.getRestaurants
  });

  const { data: activities } = useQuery({
    queryKey: ['activities'],
    queryFn: activityService.getActivities
  });

  const handleEditActivity = (activity: Activity) => {
    setEditingActivity({ ...activity });
  };

  const handleSaveActivity = () => {
    if (editingActivity) {
      setActivityList(
        activityList.map((a) =>
          a.id === editingActivity.id ? editingActivity : a,
        ),
      );
      setEditingActivity(null);
    }
  };

  const handleDeleteActivity = (id: number) => {
    setActivityList(activityList.filter((a) => a.id !== id));
  };

  const handleAddActivity = () => {
    const newActivity: Activity = {
      id: Math.max(...activityList.map((a) => a.id), 0) + 1,
      time: "10:00 AM",
      type: "activity",
      title: "New Activity",
      description: "Click edit to add details",
      cost: 0,
      status: "pending",
      dayId: selectedDay,
    };
    setActivityList([...activityList, newActivity]);
  };

  const handleAddDay = () => {
    const newDay: Day = {
      day: days.length + 1,
      date: `Dec ${15 + days.length}`,
      title: "New Day",
    };
    setDays([...days, newDay]);
  };

  const moveActivity = (
    dragIndex: number,
    hoverIndex: number,
  ) => {
    const currentDayActivities = activityList.filter(
      (a) => a.dayId === selectedDay,
    );
    const draggedActivity = currentDayActivities[dragIndex];
    const otherActivities = activityList.filter(
      (a) => a.dayId !== selectedDay,
    );

    const reorderedActivities = [...currentDayActivities];
    reorderedActivities.splice(dragIndex, 1);
    reorderedActivities.splice(hoverIndex, 0, draggedActivity);

    setActivityList([
      ...otherActivities,
      ...reorderedActivities,
    ]);
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "accommodation":
        return Hotel;
      case "transport":
        return Car;
      case "activity":
        return Camera;
      case "meal":
        return Utensils;
      case "free":
        return Clock;
      default:
        return MapPin;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case "accommodation":
        return "bg-blue-100 text-blue-600";
      case "transport":
        return "bg-purple-100 text-purple-600";
      case "activity":
        return "bg-orange-100 text-orange-600";
      case "meal":
        return "bg-green-100 text-green-600";
      case "free":
        return "bg-gray-100 text-gray-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const currentDayActivities = activityList.filter(
    (a) => a.dayId === selectedDay,
  );

  return (
    <div className="flex h-full bg-gray-50">
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-white border-b px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-gray-900">{itineraryTitle}</h1>
            <p className="text-gray-600">
              {days.length} Days • Sarah Johnson • Dec 15-19,
              2025
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
              <Save className="w-4 h-4" />
              Save
            </button>
            <button className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
              <Eye className="w-4 h-4" />
              Preview
            </button>
            <button className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
              <Download className="w-4 h-4" />
              Export PDF
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white hover:bg-teal-700 rounded-lg">
              <Share2 className="w-4 h-4" />
              Share with Client
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left: Day Selector */}
          <div className="w-64 bg-white border-r overflow-y-auto">
            <div className="p-4 border-b">
              <h2 className="text-gray-900 mb-2">Days</h2>
              <button
                className="w-full flex items-center justify-center gap-2 px-4 py-2 border-2 border-dashed border-gray-300 text-gray-600 hover:border-gray-400 rounded-lg"
                onClick={handleAddDay}
              >
                <Plus className="w-4 h-4" />
                Add Day
              </button>
            </div>
            <div className="p-2">
              {days.map((day) => (
                <button
                  key={day.day}
                  onClick={() => setSelectedDay(day.day)}
                  className={`w-full text-left p-4 rounded-lg mb-2 transition-colors ${
                    selectedDay === day.day
                      ? "bg-teal-50 border-2 border-teal-600"
                      : "hover:bg-gray-50 border-2 border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`text-gray-900 ${selectedDay === day.day ? "text-teal-600" : ""}`}
                    >
                      Day {day.day}
                    </span>
                    <span className="text-gray-500">
                      • {day.date}
                    </span>
                  </div>
                  <p className="text-gray-600">{day.title}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Center: Timeline */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-8">
              <div className="max-w-3xl">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-gray-900">
                      Day {selectedDay}:{" "}
                      {
                        days.find((d) => d.day === selectedDay)
                          ?.title
                      }
                    </h2>
                    <p className="text-gray-600">
                      {
                        days.find((d) => d.day === selectedDay)
                          ?.date
                      }
                      , 2025
                    </p>
                  </div>
                  <button
                    className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white hover:bg-teal-700 rounded-lg"
                    onClick={handleAddActivity}
                  >
                    <Plus className="w-4 h-4" />
                    Add Activity
                  </button>
                </div>

                <div className="space-y-4">
                  {currentDayActivities.map(
                    (activity, index) => (
                      <DraggableActivity
                        key={activity.id}
                        activity={activity}
                        index={index}
                        onEdit={handleEditActivity}
                        onDelete={handleDeleteActivity}
                        moveActivity={moveActivity}
                        getActivityIcon={getActivityIcon}
                        getActivityColor={getActivityColor}
                      />
                    ),
                  )}
                </div>

                {/* Add Activity Button */}
                <button
                  className="w-full mt-4 p-6 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-gray-400 hover:bg-gray-50 flex items-center justify-center gap-2"
                  onClick={handleAddActivity}
                >
                  <Plus className="w-5 h-5" />
                  Add Activity to This Day
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel */}
          {showRightPanel && (
            <div className="w-96 bg-white border-l overflow-y-auto">
              {/* Panel Tabs */}
              <div className="flex border-b">
                <button
                  onClick={() => setShowRightPanel("cost")}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 ${
                    showRightPanel === "cost"
                      ? "border-b-2 border-teal-600 text-teal-600"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Calculator className="w-4 h-4" />
                  Cost
                </button>
                <button
                  onClick={() => setShowRightPanel("map")}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 ${
                    showRightPanel === "map"
                      ? "border-b-2 border-teal-600 text-teal-600"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <MapIcon className="w-4 h-4" />
                  Map
                </button>
              </div>

              {/* Cost Calculator */}
              {showRightPanel === "cost" && (
                <div className="p-6">
                  <h3 className="text-gray-900 mb-6">
                    Cost Calculator
                  </h3>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-center justify-between py-3 border-b border-gray-200">
                      <span className="text-gray-600">
                        Accommodations
                      </span>
                      <span className="text-gray-900">
                        $3,200
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-gray-200">
                      <span className="text-gray-600">
                        Transport
                      </span>
                      <span className="text-gray-900">
                        $250
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-gray-200">
                      <span className="text-gray-600">
                        Meals
                      </span>
                      <span className="text-gray-900">
                        $230
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-gray-200">
                      <span className="text-gray-600">
                        Activities
                      </span>
                      <span className="text-gray-900">$0</span>
                    </div>
                    <div className="flex items-center justify-between py-3 text-gray-900">
                      <span>Total Cost</span>
                      <span>$3,680</span>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    <h4 className="text-gray-900 mb-4">
                      Pricing & Margin
                    </h4>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-gray-700 mb-1">
                          Agent Cost
                        </label>
                        <input
                          type="text"
                          defaultValue="$3,680"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 mb-1">
                          Client Price
                        </label>
                        <input
                          type="text"
                          defaultValue="$4,500"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                        <span className="text-gray-900">
                          Profit Margin
                        </span>
                        <span className="text-green-600">
                          $820 (22%)
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      navigate("/dashboard/quotations")
                    }
                    className="w-full bg-teal-600 text-white px-4 py-3 rounded-lg hover:bg-teal-700 flex items-center justify-center gap-2"
                  >
                    <FileText className="w-4 h-4" />
                    Convert to Quotation
                  </button>
                </div>
              )}

              {/* Map View */}
              {showRightPanel === "map" && (
                <div className="p-6">
                  <h3 className="text-gray-900 mb-4">
                    Itinerary Map
                  </h3>
                  <GoogleMap
                    locations={activityList
                      .filter((a) => a.type !== "free")
                      .map((a) => ({
                        name: a.title,
                        type: a.type,
                      }))}
                    apiKey="AIzaSyAq1nxOhZHm_R64tjQZ8lcYRppoWNPFj3g"
                  />
                  <div className="mt-4">
                    <h4 className="text-gray-700 mb-2">
                      Locations
                    </h4>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {activityList
                        .filter((a) => a.type !== "free")
                        .map((activity) => {
                          const Icon = getActivityIcon(
                            activity.type,
                          );
                          const color =
                            activity.type === "accommodation"
                              ? "text-blue-600 bg-blue-50"
                              : activity.type === "transport"
                                ? "text-purple-600 bg-purple-50"
                                : activity.type === "activity"
                                  ? "text-orange-600 bg-orange-50"
                                  : "text-green-600 bg-green-50";
                          return (
                            <div
                              key={activity.id}
                              className={`flex items-center gap-2 p-3 ${color} rounded-lg`}
                            >
                              <Icon className="w-4 h-4" />
                              <span className="text-gray-900">
                                {activity.title}
                              </span>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Edit Activity Modal */}
      {editingActivity && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Edit Activity</h3>
              <button 
                onClick={() => setEditingActivity(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              {/* Activity Type Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Activity Type</label>
                <select
                  value={editingActivity.type}
                  onChange={(e) => setEditingActivity({ ...editingActivity, type: e.target.value as any })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                >
                  <option value="activity">Activity</option>
                  <option value="accommodation">Accommodation</option>
                  <option value="transport">Transport</option>
                  <option value="meal">Restaurant/Meal</option>
                  <option value="free">Free Time</option>
                </select>
              </div>

              {/* Dynamic Item Selection based on Type */}
              {editingActivity.type === 'accommodation' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Select Accommodation</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    onChange={(e) => {
                      const item = accommodations?.find((a: any) => a.id === e.target.value);
                      if (item) {
                        setEditingActivity({
                          ...editingActivity,
                          title: item.name,
                          description: item.description || editingActivity.description,
                          cost: item.price_per_night || editingActivity.cost,
                          supplierId: item.id
                        });
                      }
                    }}
                  >
                    <option value="">Select an accommodation...</option>
                    {accommodations?.map((item: any) => (
                      <option key={item.id} value={item.id}>{item.name}</option>
                    ))}
                  </select>
                </div>
              )}

              {editingActivity.type === 'transport' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Select Transport Provider</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    onChange={(e) => {
                      const item = transportProviders?.find((t: any) => t.id === e.target.value);
                      if (item) {
                        setEditingActivity({
                          ...editingActivity,
                          title: item.name,
                          description: item.description || editingActivity.description,
                          supplierId: item.id
                        });
                      }
                    }}
                  >
                    <option value="">Select a provider...</option>
                    {transportProviders?.map((item: any) => (
                      <option key={item.id} value={item.id}>{item.name}</option>
                    ))}
                  </select>
                </div>
              )}

              {editingActivity.type === 'meal' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Select Restaurant</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    onChange={(e) => {
                      const item = restaurants?.find((r: any) => r.id === e.target.value);
                      if (item) {
                        setEditingActivity({
                          ...editingActivity,
                          title: item.name,
                          description: item.cuisine_type ? `${item.cuisine_type} cuisine` : editingActivity.description,
                          supplierId: item.id
                        });
                      }
                    }}
                  >
                    <option value="">Select a restaurant...</option>
                    {restaurants?.map((item: any) => (
                      <option key={item.id} value={item.id}>{item.name}</option>
                    ))}
                  </select>
                </div>
              )}

              {editingActivity.type === 'activity' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Select Activity</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    onChange={(e) => {
                      const item = activities?.find((a: any) => a.id === e.target.value);
                      if (item) {
                        setEditingActivity({
                          ...editingActivity,
                          title: item.name,
                          description: item.description || editingActivity.description,
                          cost: item.price || editingActivity.cost,
                          supplierId: item.id
                        });
                      }
                    }}
                  >
                    <option value="">Select an activity...</option>
                    {activities?.map((item: any) => (
                      <option key={item.id} value={item.id}>{item.name}</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  value={editingActivity.title}
                  onChange={(e) => setEditingActivity({ ...editingActivity, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                <input
                  type="time"
                  value={editingActivity.time}
                  onChange={(e) => setEditingActivity({ ...editingActivity, time: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={editingActivity.description}
                  onChange={(e) => setEditingActivity({ ...editingActivity, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Cost ($)</label>
                  <input
                    type="number"
                    value={editingActivity.cost}
                    onChange={(e) => setEditingActivity({ ...editingActivity, cost: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    value={editingActivity.status}
                    onChange={(e) => setEditingActivity({ ...editingActivity, status: e.target.value as any })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  >
                    <option value="confirmed">Confirmed</option>
                    <option value="pending">Pending</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
              <button
                onClick={() => setEditingActivity(null)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveActivity}
                className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ItineraryBuilder() {
  return (
    <DndProvider backend={HTML5Backend}>
      <ItineraryBuilderContent />
    </DndProvider>
  );
}
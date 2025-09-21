import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Clock, 
  Users, 
  Navigation, 
  Bus, 
  Home, 
  Map, 
  Settings, 
  Bell,
  User,
  Filter,
  Search,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Phone,
  Star
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import TabNavigator from './TabNavigator';

// Screen size hook
const useScreenSize = () => {
  const [screenSize, setScreenSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1024,
    isMobile: typeof window !== 'undefined' ? window.innerWidth < 768 : false,
    isDesktop: typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  });

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setScreenSize({
        width,
        isMobile: width < 768,
        isDesktop: width >= 768
      });
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return screenSize;
};

// Mock data for buses
const mockBuses = [
  {
    id: 'BUS001',
    route: 'Route 15A',
    destination: 'Downtown Station',
    currentLocation: 'Main Street & 5th Ave',
    eta: '3 min',
    distance: '0.8 km',
    seatsAvailable: 12,
    totalSeats: 45,
    status: 'on-time',
    driverName: 'John Smith',
    driverPhone: '+1-555-0123',
    speed: '25 km/h',
    nextStops: ['Central Plaza', 'City Mall', 'Downtown Station'],
    crowdLevel: 'medium',
    isTracked: true
  },
  {
    id: 'BUS002',
    route: 'Route 23B',
    destination: 'Airport Terminal',
    currentLocation: 'Highway 401 & Park Rd',
    eta: '7 min',
    distance: '2.1 km',
    seatsAvailable: 28,
    totalSeats: 50,
    status: 'delayed',
    driverName: 'Sarah Johnson',
    driverPhone: '+1-555-0124',
    speed: '15 km/h',
    nextStops: ['Tech Park', 'University Campus', 'Airport Terminal'],
    crowdLevel: 'low',
    isTracked: false
  },
  {
    id: 'BUS003',
    route: 'Route 15A',
    destination: 'Downtown Station',
    currentLocation: 'Oak Street Station',
    eta: '12 min',
    distance: '4.2 km',
    seatsAvailable: 3,
    totalSeats: 45,
    status: 'on-time',
    driverName: 'Mike Davis',
    driverPhone: '+1-555-0125',
    speed: '30 km/h',
    nextStops: ['Elm Street', 'Main Plaza', 'Downtown Station'],
    crowdLevel: 'high',
    isTracked: false
  }
];

export default function LiveTracker() {
  const screenSize = useScreenSize();
  const navigate = useNavigate();
  const [buses, setBuses] = useState(mockBuses);
  const [selectedRoute, setSelectedRoute] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedBus, setSelectedBus] = useState(null);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setBuses(prevBuses => 
        prevBuses.map(bus => ({
          ...bus,
          eta: updateETA(bus.eta),
          seatsAvailable: Math.max(0, Math.min(bus.totalSeats, bus.seatsAvailable + Math.floor(Math.random() * 5) - 2))
        }))
      );
    }, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, []);

  const updateETA = (currentETA) => {
    const minutes = parseInt(currentETA);
    const newMinutes = Math.max(1, minutes - 1);
    return `${newMinutes} min`;
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1500);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'on-time': return 'text-green-600 bg-green-50';
      case 'delayed': return 'text-orange-600 bg-orange-50';
      case 'cancelled': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getCrowdColor = (level) => {
    switch (level) {
      case 'low': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'high': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const filteredBuses = buses.filter(bus => {
    const matchesRoute = selectedRoute === 'all' || bus.route.includes(selectedRoute);
    const matchesSearch = bus.route.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         bus.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         bus.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRoute && matchesSearch;
  });

  // Desktop Sidebar
  const DesktopSidebar = () => {
    const menuItems = [
      { name: 'Home', icon: Home, path: '/' },
      { name: 'Live Tracker', icon: Map, path: '/livetracker', active: true },
      { name: 'My Trips', icon: Users, path: '/mytrips' },
      { name: 'Settings', icon: Settings, path: '/settings' }
    ];

    return (
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <Bus className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">GO-Transit</h1>
              <p className="text-sm text-gray-500">Bus Tracking</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-colors ${
                    item.active
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-500'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">John Doe</p>
              <p className="text-xs text-gray-500">Commuter</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Bus Card Component
  const BusCard = ({ bus, isDesktop = false }) => (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow ${isDesktop ? 'mb-4' : 'mb-3'}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <Bus className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-lg">{bus.id}</h3>
            <p className="text-gray-600 text-sm">{bus.route}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(bus.status)}`}>
            {bus.status}
          </span>
          <button
            onClick={() => setSelectedBus(selectedBus === bus.id ? null : bus.id)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Navigation className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">To: {bus.destination}</span>
          </div>
          <span className="text-sm font-medium text-gray-900">{bus.distance}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-600">ETA: {bus.eta}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="w-4 h-4 text-gray-400" />
            <span className={`text-sm font-medium ${getCrowdColor(bus.crowdLevel)}`}>
              {bus.seatsAvailable}/{bus.totalSeats} seats
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Current: {bus.currentLocation}</span>
          <span className="text-xs text-gray-500">{bus.speed}</span>
        </div>

        {/* Progress bar for seat availability */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full ${
              bus.seatsAvailable > bus.totalSeats * 0.5 ? 'bg-green-500' :
              bus.seatsAvailable > bus.totalSeats * 0.2 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${(bus.seatsAvailable / bus.totalSeats) * 100}%` }}
          ></div>
        </div>

        {selectedBus === bus.id && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-3">
            <div className="text-sm">
              <p className="font-medium text-gray-900 mb-2">Next Stops:</p>
              <ul className="space-y-1">
                {bus.nextStops.map((stop, index) => (
                  <li key={index} className="flex items-center space-x-2 text-gray-600">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>{stop}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center justify-between pt-2">
              <div className="text-sm">
                <p className="text-gray-600">Driver: {bus.driverName}</p>
                <p className="text-gray-500 text-xs">{bus.driverPhone}</p>
              </div>
              <div className="flex space-x-2">
                <button className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100">
                  <Phone className="w-4 h-4" />
                </button>
                <button 
                  className={`p-2 rounded-lg ${bus.isTracked ? 'bg-yellow-50 text-yellow-600' : 'bg-gray-50 text-gray-600'} hover:bg-yellow-100`}
                >
                  <Star className={`w-4 h-4 ${bus.isTracked ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Desktop Layout
  const DesktopLayout = () => (
    <div className="min-h-screen bg-gray-50 flex">
      <DesktopSidebar />
      
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                <Map className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Live Bus Tracker</h1>
                <p className="text-gray-600">Real-time bus locations and arrival times</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={handleRefresh}
                className={`p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors ${isRefreshing ? 'animate-spin' : ''}`}
              >
                <RefreshCw className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <Bell className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto">
            {/* Filters and Search */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Filter Buses</h2>
                <span className="text-sm text-gray-500">{filteredBuses.length} buses found</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                  <div className="relative">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by route, destination..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Route</label>
                  <select
                    value={selectedRoute}
                    onChange={(e) => setSelectedRoute(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  >
                    <option value="all">All Routes</option>
                    <option value="15A">Route 15A</option>
                    <option value="23B">Route 23B</option>
                    <option value="30C">Route 30C</option>
                  </select>
                </div>
                
                <div className="flex items-end">
                  <button className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">
                    Apply Filters
                  </button>
                </div>
              </div>
            </div>

            {/* Bus List */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredBuses.map(bus => (
                <BusCard key={bus.id} bus={bus} isDesktop={true} />
              ))}
            </div>

            {filteredBuses.length === 0 && (
              <div className="text-center py-12">
                <Bus className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No buses found</h3>
                <p className="text-gray-600">Try adjusting your search filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  // Mobile Layout
  const MobileLayout = () => (
    <div className="max-w-sm mx-auto bg-gray-100 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-green-500 text-white px-4 py-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-green-400 rounded-full flex items-center justify-center">
            <Map className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold">Live Tracker</h1>
            <p className="text-green-100 text-sm">Real-time bus locations</p>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-green-100">{filteredBuses.length} buses nearby</span>
          <button
            onClick={handleRefresh}
            className={`p-2 bg-green-600 rounded-lg hover:bg-green-700 transition-colors ${isRefreshing ? 'animate-spin' : ''}`}
          >
            <RefreshCw className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="px-4 py-4 bg-white border-b border-gray-200">
        <div className="relative mb-3">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search buses..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
          />
        </div>
        
        <div className="flex space-x-2 overflow-x-auto">
          <button
            onClick={() => setSelectedRoute('all')}
            className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${
              selectedRoute === 'all' ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            All Routes
          </button>
          <button
            onClick={() => setSelectedRoute('15A')}
            className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${
              selectedRoute === '15A' ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            Route 15A
          </button>
          <button
            onClick={() => setSelectedRoute('23B')}
            className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${
              selectedRoute === '23B' ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            Route 23B
          </button>
        </div>
      </div>

      {/* Bus List */}
      <div className="px-4 py-4 space-y-3">
        {filteredBuses.map(bus => (
          <BusCard key={bus.id} bus={bus} />
        ))}
        
        {filteredBuses.length === 0 && (
          <div className="text-center py-12">
            <Bus className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No buses found</h3>
            <p className="text-gray-600 text-sm">Try adjusting your search</p>
          </div>
        )}
      </div>

      <TabNavigator />
    </div>
  );

  return screenSize.isDesktop ? <DesktopLayout /> : <MobileLayout />;
}
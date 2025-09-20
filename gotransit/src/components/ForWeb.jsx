import React, { useState } from 'react';
import { 
  Home, 
  Map, 
  Users, 
  Settings, 
  MapPin, 
  Navigation, 
  Bell,
  User,
  Menu,
  X,
  Bus
} from 'lucide-react';

// Responsive Layout Container
const ResponsiveLayout = ({ children, currentPage = 'Home' }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Desktop Layout */}
      <div className="hidden lg:flex">
        {/* Desktop Sidebar */}
        <DesktopSidebar currentPage={currentPage} />
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          <DesktopHeader />
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>

      {/* Tablet Layout */}
      <div className="hidden md:block lg:hidden">
        <div className="flex">
          {/* Tablet Sidebar - Collapsible */}
          <TabletSidebar isOpen={sidebarOpen} onToggle={setSidebarOpen} currentPage={currentPage} />
          
          {/* Main Content */}
          <div className="flex-1 flex flex-col">
            <TabletHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
            <main className="flex-1 overflow-y-auto p-6">
              {children}
            </main>
          </div>
        </div>
      </div>

      {/* Mobile Layout - Your existing design */}
      <div className="block md:hidden">
        {children}
        <MobileTabBar currentPage={currentPage} />
      </div>
    </div>
  );
};

// Desktop Sidebar
const DesktopSidebar = ({ currentPage }) => {
  const menuItems = [
    { name: 'Home', icon: Home, path: '/' },
    { name: 'Live Tracker', icon: Map, path: '/livetracker' },
    { name: 'My Trips', icon: Users, path: '/mytrips' },
    { name: 'Settings', icon: Settings, path: '/settings' }
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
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

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.name}>
              <button
                className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-colors ${
                  currentPage === item.name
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

      {/* User Profile */}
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

// Desktop Header
const DesktopHeader = () => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
          <p className="text-gray-600">Track your buses in real-time</p>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
            <Bell className="w-5 h-5" />
          </button>
          <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
            Quick Search
          </button>
        </div>
      </div>
    </header>
  );
};

// Tablet Sidebar
const TabletSidebar = ({ isOpen, onToggle, currentPage }) => {
  const menuItems = [
    { name: 'Home', icon: Home, path: '/' },
    { name: 'Live Tracker', icon: Map, path: '/livetracker' },
    { name: 'My Trips', icon: Users, path: '/mytrips' },
    { name: 'Settings', icon: Settings, path: '/settings' }
  ];

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onToggle}
        />
      )}
      
      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 transform transition-transform z-50 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <Bus className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg font-bold text-gray-900">GO-Transit</h1>
          </div>
          <button
            onClick={onToggle}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.name}>
                <button
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-colors ${
                    currentPage === item.name
                      ? 'bg-blue-50 text-blue-700'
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
      </div>
    </>
  );
};

// Tablet Header
const TabletHeader = ({ onMenuClick }) => {
  return (
    <header className="bg-white border-b border-gray-200 px-4 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuClick}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-gray-900">GO-Transit</h2>
            <p className="text-sm text-gray-600">Bus Tracking</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
            <Bell className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
        </div>
      </div>
    </header>
  );
};

// Mobile Tab Bar (your existing design)
const MobileTabBar = ({ currentPage }) => {
  const tabs = [
    { name: 'Home', icon: Home },
    { name: 'Live Tracker', icon: Map },
    { name: 'My Trips', icon: Users },
    { name: 'Settings', icon: Settings }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 px-4 py-2">
      <div className="flex justify-around">
        {tabs.map((tab) => (
          <button
            key={tab.name}
            className={`flex flex-col items-center py-2 px-4 ${
              currentPage === tab.name ? 'text-blue-500' : 'text-gray-400'
            }`}
          >
            <tab.icon className="w-5 h-5 mb-1" />
            <span className="text-xs font-medium">{tab.name}</span>
            {currentPage === tab.name && (
              <div className="w-6 h-0.5 bg-blue-500 mt-1 rounded-full" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

// Responsive Home Page Component
const ResponsiveHomePage = () => {
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState('');

  return (
    <ResponsiveLayout currentPage="Home">
      {/* Desktop/Tablet Layout */}
      <div className="hidden md:block">
        <div className="max-w-4xl mx-auto p-6">
          {/* Hero Section */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl text-white p-8 mb-8">
            <div className="max-w-2xl">
              <h1 className="text-4xl font-bold mb-4">
                Catch <span className="text-blue-200">Every</span> Ride.
              </h1>
              <p className="text-xl text-blue-100">
                Track public transport in real time with our advanced tracking system.
              </p>
            </div>
          </div>

          {/* Search Section */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Search Card */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-2xl font-semibold text-gray-900 mb-6">Plan Your Journey</h2>
                
                <div className="space-y-4">
                  {/* From Location */}
                  <div className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-blue-300 focus-within:border-blue-500 transition-colors">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mr-4"></div>
                    <div className="flex-1">
                      <label className="text-sm font-medium text-blue-600 block mb-1">From</label>
                      <input
                        type="text"
                        placeholder="Your current location"
                        value={fromLocation}
                        onChange={(e) => setFromLocation(e.target.value)}
                        className="w-full text-gray-800 bg-transparent border-none outline-none text-base"
                      />
                    </div>
                    <Navigation className="w-5 h-5 text-gray-400" />
                  </div>

                  {/* To Location */}
                  <div className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-blue-300 focus-within:border-blue-500 transition-colors">
                    <MapPin className="w-4 h-4 text-blue-500 mr-4" />
                    <div className="flex-1">
                      <label className="text-sm font-medium text-gray-700 block mb-1">To</label>
                      <input
                        type="text"
                        placeholder="Where are you going?"
                        value={toLocation}
                        onChange={(e) => setToLocation(e.target.value)}
                        className="w-full text-gray-800 bg-transparent border-none outline-none text-base"
                      />
                    </div>
                  </div>

                  {/* Search Button */}
                  <button className="w-full bg-blue-500 text-white py-4 rounded-lg text-lg font-semibold hover:bg-blue-600 transition-colors">
                    Find Routes
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Actions Sidebar */}
            <div className="space-y-6">
              {/* Live Tracker Card */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Map className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Live Tracker</h3>
                    <p className="text-sm text-gray-600">Real-time locations</p>
                  </div>
                </div>
                <button className="w-full bg-green-50 text-green-700 py-3 rounded-lg font-medium hover:bg-green-100 transition-colors">
                  Open Live Map
                </button>
              </div>

              {/* Recent Trips */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">My Trips</h3>
                    <p className="text-sm text-gray-600">Trip history</p>
                  </div>
                </div>
                <button className="w-full bg-purple-50 text-purple-700 py-3 rounded-lg font-medium hover:bg-purple-100 transition-colors">
                  View All Trips
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="block md:hidden max-w-sm mx-auto bg-gray-100 min-h-screen flex flex-col pb-20">
        {/* Header */}
        <div className="bg-gray-200 px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold text-black">GO-Transit</h1>
          <div className="flex space-x-4">
            <button className="text-black font-medium">Login</button>
            <button className="text-black font-medium">Sign up</button>
            <button className="text-black">
              <div className="w-5 h-5 flex flex-col justify-center items-center">
                <div className="w-4 h-0.5 bg-black mb-0.5"></div>
                <div className="w-4 h-0.5 bg-black mb-0.5"></div>
                <div className="w-4 h-0.5 bg-black"></div>
              </div>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 px-4 py-6 bg-gray-100">
          {/* Hero Text */}
          <div className="mb-6">
            <h2 className="text-3xl font-light text-black mb-2">
              Catch <span className="text-blue-500 font-normal">Every</span> Ride.
            </h2>
            <p className="text-gray-600 text-base">
              Track public transport in <span className="text-blue-500">real time</span>.
            </p>
          </div>

          {/* Location Input Form */}
          <div className="bg-white rounded-lg shadow-sm mb-4">
            {/* From Location */}
            <div className="px-4 py-4 border-b border-gray-100">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-4"></div>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Your location"
                    value={fromLocation}
                    onChange={(e) => setFromLocation(e.target.value)}
                    className="w-full text-blue-500 placeholder-blue-500 bg-transparent border-none outline-none text-base"
                  />
                </div>
                <Navigation className="w-4 h-4 text-gray-400" />
              </div>
            </div>

            {/* To Location */}
            <div className="px-4 py-4">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 text-blue-500 mr-4" />
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Where are you going?"
                    value={toLocation}
                    onChange={(e) => setToLocation(e.target.value)}
                    className="w-full text-gray-700 placeholder-gray-500 bg-transparent border-none outline-none text-base"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Check Button */}
          <button className="w-full bg-blue-500 text-white py-4 rounded-lg text-lg font-medium hover:bg-blue-600 transition-colors">
            Check
          </button>
        </div>
      </div>
    </ResponsiveLayout>
  );
};

export default ResponsiveHomePage;
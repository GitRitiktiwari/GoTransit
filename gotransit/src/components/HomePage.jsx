import React from 'react';
import { MapPin, Navigation, Home, Map, Users, Settings, Bell, User, Bus, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import TabNavigator from './TabNavigator'; // Your existing tab navigator

import { useState, useEffect } from 'react';

export const useScreenSize = () => {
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

function HomePage() {
  const navigate = useNavigate();
  const screenSize = useScreenSize(); // Use the hook
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState('');

  // Desktop Layout Component
  const DesktopLayout = () => (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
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
            <li>
              <button className="w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg bg-blue-50 text-blue-700" onClick={() => navigate('/')}>
                <Home className="w-5 h-5" />

                <span className="font-medium">Home</span>
              </button>
            </li>
            <li>
              <button 
                onClick={() => navigate('/livetracker')}
                className="w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg text-gray-600 hover:bg-gray-50"
              >
                <Map className="w-5 h-5" />
                <span className="font-medium">Live Tracker</span>
              </button>
            </li>
            <li>
              <button 
                onClick={() => navigate('/mytrips')}
                className="w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg text-gray-600 hover:bg-gray-50"
              >
                <Users className="w-5 h-5" />
                <span className="font-medium">My Trips</span>
              </button>
            </li>
            <li>
              <button 
                onClick={() => navigate('/settings')}
                className="w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg text-gray-600 hover:bg-gray-50"
              >
                <Settings className="w-5 h-5" />
                <span className="font-medium">Settings</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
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
              <button 
                onClick={() => navigate('/login')}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
              >
                Login
              </button>
              <button className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700">
                Sign Up
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl text-white p-8 mb-8">
              <h1 className="text-5xl font-bold mb-4">
                Catch <span className="text-blue-200">Every</span> Ride.
              </h1>
              <p className="text-xl text-blue-100">
                Track public transport in real time with our advanced tracking system.
              </p>
            </div>

            {/* Search Section */}
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-6">Plan Your Journey</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">From</label>
                      <div className="flex items-center p-4 border-2 border-gray-200 rounded-xl hover:border-blue-300 focus-within:border-blue-500">
                        <div className="w-3 h-3 bg-blue-500 rounded-full mr-4"></div>
                        <input
                          type="text"
                          placeholder="Enter your current location"
                          value={fromLocation}
                          onChange={(e) => setFromLocation(e.target.value)}
                          className="flex-1 text-gray-800 bg-transparent border-none outline-none text-lg"
                        />
                        <Navigation className="w-6 h-6 text-gray-400" />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">To</label>
                      <div className="flex items-center p-4 border-2 border-gray-200 rounded-xl hover:border-blue-300 focus-within:border-blue-500">
                        <MapPin className="w-5 h-5 text-blue-500 mr-4" />
                        <input
                          type="text"
                          placeholder="Enter your destination"
                          value={toLocation}
                          onChange={(e) => setToLocation(e.target.value)}
                          className="flex-1 text-gray-800 bg-transparent border-none outline-none text-lg"
                        />
                      </div>
                    </div>

                    <button onClick={() => navigate('/login')} className="w-full bg-blue-500 text-white py-4 rounded-xl text-lg font-semibold hover:bg-blue-600">
                      Check
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <Map className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Live Tracker</h3>
                      <p className="text-sm text-gray-600">Real-time locations</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => navigate('/livetracker')}
                    className="w-full bg-green-50 text-green-700 py-3 rounded-lg font-medium hover:bg-green-100"
                  >
                    Open Live Map
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Your existing mobile layout (unchanged)
  const MobileLayout = () => (
    <div className="max-w-sm mx-auto bg-gray-100 min-h-screen flex flex-col">
      {/* Your existing mobile header */}
      <div className="bg-gray-200 px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold text-black">GO-Transit</h1>
        <div className="flex space-x-4">
          <button className="text-black font-medium" onClick={() => navigate('/login')}>Login</button>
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

      {/* Your existing mobile content */}
      <div className="flex-1 px-4 py-6 bg-gray-100">
        <div className="mb-6">
          <h2 className="text-3xl font-light text-black mb-2">
            Catch <span className="text-blue-500 font-normal">Every</span> Ride.
          </h2>
          <p className="text-gray-600 text-base">
            Track public transport in <span className="text-blue-500">real time</span>.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm mb-4">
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

        <button 
          className="w-full bg-blue-500 text-white py-4 rounded-lg text-lg font-medium hover:bg-blue-600 transition-colors" 
          onClick={() => navigate('/login')}
        >
          Check
        </button>
      </div>

      {/* Your existing TabNavigator */}
      <TabNavigator/>
    </div>
  );

  // Conditional rendering based on screen size
  return screenSize.isDesktop ? <DesktopLayout /> : <MobileLayout />;
}

export default HomePage;
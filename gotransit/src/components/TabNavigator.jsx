import React from 'react'
import {useState} from 'react'
import { useNavigate } from 'react-router-dom';
import { Home, Map, Users, Settings  } from 'lucide-react';


const TabNavigator = () => {
    const [activeTab, setActiveTab] = useState('Home');
    const navigate = useNavigate();
  return (
    
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 px-4 py-2 block md:hidden">
        <div className="flex justify-around">
          {/* Home Tab */}
          <button 
            onClick={() => {setActiveTab('Home'); navigate('/');}}
            className={`flex flex-col items-center py-2 px-4 ${activeTab === 'Home' ? 'text-blue-500' : 'text-gray-400'}`}
          >
            <Home className="w-5 h-5 mb-1" />
            <span className="text-xs font-medium">Home</span>
            {activeTab === 'Home' && <div className="w-6 h-0.5 bg-blue-500 mt-1 rounded-full"></div>}
          </button>

          {/* Live Tracker Tab */}
          <button 
            onClick={() => {setActiveTab('Live Tracker'); navigate('/livetracker');}}
            className={`flex flex-col items-center py-2 px-4 ${activeTab === 'Live Tracker' ? 'text-blue-500' : 'text-gray-400'}`}
          >
            <Map className="w-5 h-5 mb-1" />
            <span className="text-xs font-medium">Live Tracker</span>
            {activeTab === 'Live Tracker' && <div className="w-6 h-0.5 bg-blue-500 mt-1 rounded-full"></div>}
          </button>

          {/* My Trips Tab */}
          <button 
            onClick={() => {setActiveTab('My Trips'); navigate('/mytrips');}}
            className={`flex flex-col items-center py-2 px-4 ${activeTab === 'My Trips' ? 'text-blue-500' : 'text-gray-400'}`}
          >
            <Users className="w-5 h-5 mb-1" />
            <span className="text-xs font-medium">My Trips</span>
            {activeTab === 'My Trips' && <div className="w-6 h-0.5 bg-blue-500 mt-1 rounded-full"></div>}
          </button>

          {/* Settings Tab */}
          <button 
            onClick={() => {setActiveTab('Settings');
              navigate('/settings');
            }}
            className={`flex flex-col items-center py-2 px-4 ${activeTab === 'Settings' ? 'text-blue-500' : 'text-gray-400'}`}
          >
            <Settings className="w-5 h-5 mb-1" />
            <span className="text-xs font-medium">Settings</span>
            {activeTab === 'Settings' && <div className="w-6 h-0.5 bg-blue-500 mt-1 rounded-full"></div>}
          </button>
        </div>
      </div>
   
  )
}

export default TabNavigator

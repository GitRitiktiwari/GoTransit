import React, { useState } from 'react';

import { 
  ArrowLeft, 
  User, 
  Bell, 
  Shield, 
  MapPin, 
  Smartphone, 
  Moon, 
  Sun, 
  Volume2, 
  VolumeX, 
  Eye, 
  EyeOff, 
  Edit3, 
  Save, 
  X, 
  ChevronRight,
  Bus,
  Users,
  Clock,
  Route,
  HelpCircle,
  LogOut,
  Trash2
} from 'lucide-react';

export default function Settings() {

  const [userType, setUserType] = useState('commuter'); // 'commuter' or 'driver'
  const [activeSection, setActiveSection] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const [settings, setSettings] = useState({
    // Profile settings
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@email.com',
    phone: '+1 (555) 123-4567',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    
    // Notification settings
    pushNotifications: true,
    busArrivals: true,
    routeAlerts: true,
    emergencyAlerts: true,
    soundEnabled: true,
    vibrationEnabled: true,
    
    // Privacy settings
    shareLocation: true,
    showOnlineStatus: false,
    allowAnalytics: true,
    
    // App preferences
    darkMode: false,
    language: 'en',
    units: 'metric',
    autoRefresh: true,
    refreshInterval: '30',
    
    // Commuter specific
    favoriteRoutes: ['Route 15A', 'Route 23'],
    homeLocation: 'Downtown Station',
    workLocation: 'Business District',
    
    // Driver specific
    busNumber: 'BUS001',
    route: 'Route 15A - Downtown',
    workingHours: '06:00 - 18:00'
  });

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSave = () => {
    console.log('Saving settings:', settings);
    setIsEditing(false);
    // Here you would send the settings to your backend
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset to original values if needed
  };

  const SettingItem = ({ icon: Icon, title, description, children, hasChevron = true }) => (
    <div className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
      <div className="flex items-center space-x-3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${userType === 'commuter' ? 'bg-blue-100' : 'bg-purple-100'}`}>
          <Icon className={`w-5 h-5 ${userType === 'commuter' ? 'text-blue-600' : 'text-purple-600'}`} />
        </div>
        <div>
          <h3 className="font-medium text-gray-900">{title}</h3>
          {description && <p className="text-sm text-gray-500">{description}</p>}
        </div>
      </div>
      <div className="flex items-center space-x-2">
        {children}
        {hasChevron && <ChevronRight className="w-5 h-5 text-gray-400" />}
      </div>
    </div>
  );

  const ToggleSwitch = ({ enabled, onChange }) => (
    <button
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        enabled ? (userType === 'commuter' ? 'bg-blue-500' : 'bg-purple-500') : 'bg-gray-300'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );

  return (
    <div className="max-w-sm mx-auto bg-gray-50 min-h-screen">
      {/* Header */}
      <div className={`${userType === 'commuter' ? 'bg-blue-500' : 'bg-purple-600'} text-white px-4 py-6`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <button className={`p-2 hover:${userType === 'commuter' ? 'bg-blue-600' : 'bg-purple-700'} rounded-full transition-colors mr-3`}>
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-bold">Settings</h1>
          </div>
          {isEditing && (
            <div className="flex space-x-2">
              <button
                onClick={handleCancel}
                className={`p-2 hover:${userType === 'commuter' ? 'bg-blue-600' : 'bg-purple-700'} rounded-full transition-colors`}
              >
                <X className="w-5 h-5" />
              </button>
              <button
                onClick={handleSave}
                className={`p-2 hover:${userType === 'commuter' ? 'bg-blue-600' : 'bg-purple-700'} rounded-full transition-colors`}
              >
                <Save className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
        
        {/* User Type Toggle */}
        <div className="flex items-center space-x-4">
          <div className={`w-12 h-12 ${userType === 'commuter' ? 'bg-blue-400' : 'bg-purple-500'} rounded-full flex items-center justify-center`}>
            {userType === 'commuter' ? <Users className="w-6 h-6 text-white" /> : <Bus className="w-6 h-6 text-white" />}
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold">{settings.firstName} {settings.lastName}</h2>
            <p className={`${userType === 'commuter' ? 'text-blue-100' : 'text-purple-100'} text-sm`}>
              {userType === 'commuter' ? 'Commuter Account' : 'Driver Account'}
            </p>
          </div>
          <button
            onClick={() => setUserType(userType === 'commuter' ? 'driver' : 'commuter')}
            className={`px-3 py-1 ${userType === 'commuter' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-purple-700 hover:bg-purple-800'} rounded-full text-sm transition-colors`}
          >
            Switch to {userType === 'commuter' ? 'Driver' : 'Commuter'}
          </button>
        </div>
      </div>

      {/* Settings Content */}
      <div className="p-4 space-y-6">
        {/* Profile Settings */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Profile Settings</h3>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className={`p-2 ${userType === 'commuter' ? 'text-blue-500 hover:bg-blue-50' : 'text-purple-500 hover:bg-purple-50'} rounded-lg transition-colors`}
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          {isEditing ? (
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input
                    type="text"
                    value={settings.firstName}
                    onChange={(e) => handleSettingChange('firstName', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input
                    type="text"
                    value={settings.lastName}
                    onChange={(e) => handleSettingChange('lastName', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) => handleSettingChange('email', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  type="tel"
                  value={settings.phone}
                  onChange={(e) => handleSettingChange('phone', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
            </div>
          ) : (
            <div>
              <SettingItem
                icon={User}
                title="Personal Information"
                description={`${settings.firstName} ${settings.lastName} • ${settings.email}`}
                hasChevron={false}
              />
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Notifications</h3>
          </div>
          
          <SettingItem
            icon={Bell}
            title="Push Notifications"
            description="Receive app notifications"
            hasChevron={false}
          >
            <ToggleSwitch 
              enabled={settings.pushNotifications}
              onChange={(value) => handleSettingChange('pushNotifications', value)}
            />
          </SettingItem>
          
          <SettingItem
            icon={Clock}
            title={userType === 'commuter' ? 'Bus Arrivals' : 'Schedule Alerts'}
            description={userType === 'commuter' ? 'Get arrival notifications' : 'Shift and route updates'}
            hasChevron={false}
          >
            <ToggleSwitch 
              enabled={settings.busArrivals}
              onChange={(value) => handleSettingChange('busArrivals', value)}
            />
          </SettingItem>
          
          <SettingItem
            icon={Route}
            title="Route Alerts"
            description="Traffic and delay notifications"
            hasChevron={false}
          >
            <ToggleSwitch 
              enabled={settings.routeAlerts}
              onChange={(value) => handleSettingChange('routeAlerts', value)}
            />
          </SettingItem>
          
          <SettingItem
            icon={settings.soundEnabled ? Volume2 : VolumeX}
            title="Sound & Vibration"
            description={`Sound ${settings.soundEnabled ? 'on' : 'off'} • Vibration ${settings.vibrationEnabled ? 'on' : 'off'}`}
            hasChevron={false}
          >
            <div className="flex space-x-2">
              <ToggleSwitch 
                enabled={settings.soundEnabled}
                onChange={(value) => handleSettingChange('soundEnabled', value)}
              />
              <ToggleSwitch 
                enabled={settings.vibrationEnabled}
                onChange={(value) => handleSettingChange('vibrationEnabled', value)}
              />
            </div>
          </SettingItem>
        </div>

        {/* Privacy & Security */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Privacy & Security</h3>
          </div>
          
          <SettingItem
            icon={MapPin}
            title="Share Location"
            description={userType === 'commuter' ? 'Help improve arrival times' : 'Share bus location with passengers'}
            hasChevron={false}
          >
            <ToggleSwitch 
              enabled={settings.shareLocation}
              onChange={(value) => handleSettingChange('shareLocation', value)}
            />
          </SettingItem>
          
          <SettingItem
            icon={Shield}
            title="Privacy Settings"
            description="Data collection and usage"
          />
          
          <SettingItem
            icon={Eye}
            title="Change Password"
            description="Update your account password"
          />
        </div>

        {/* App Preferences */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">App Preferences</h3>
          </div>
          
          <SettingItem
            icon={settings.darkMode ? Moon : Sun}
            title="Dark Mode"
            description="Change app appearance"
            hasChevron={false}
          >
            <ToggleSwitch 
              enabled={settings.darkMode}
              onChange={(value) => handleSettingChange('darkMode', value)}
            />
          </SettingItem>
          
          <SettingItem
            icon={Smartphone}
            title="Auto Refresh"
            description={`Updates every ${settings.refreshInterval} seconds`}
            hasChevron={false}
          >
            <ToggleSwitch 
              enabled={settings.autoRefresh}
              onChange={(value) => handleSettingChange('autoRefresh', value)}
            />
          </SettingItem>
        </div>

        {/* User-Type Specific Settings */}
        {userType === 'commuter' ? (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900">Commuter Preferences</h3>
            </div>
            
            <SettingItem
              icon={Route}
              title="Favorite Routes"
              description={settings.favoriteRoutes.join(', ')}
            />
            
            <SettingItem
              icon={MapPin}
              title="Saved Locations"
              description={`Home: ${settings.homeLocation} • Work: ${settings.workLocation}`}
            />
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900">Driver Information</h3>
            </div>
            
            <SettingItem
              icon={Bus}
              title="Bus Details"
              description={`${settings.busNumber} • ${settings.route}`}
              hasChevron={false}
            />
            
            <SettingItem
              icon={Clock}
              title="Working Hours"
              description={settings.workingHours}
            />
          </div>
        )}

        {/* Support & About */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Support & About</h3>
          </div>
          
          <SettingItem
            icon={HelpCircle}
            title="Help & Support"
            description="Get help and contact support"
          />
          
          <SettingItem
            icon={LogOut}
            title="Sign Out"
            description="Sign out from your account"
            hasChevron={false}
          >
            <button className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition-colors">
              Sign Out
            </button>
          </SettingItem>
          
          <SettingItem
            icon={Trash2}
            title="Delete Account"
            description="Permanently delete your account"
            hasChevron={false}
          >
            <button className="px-4 py-2 bg-red-100 text-red-600 rounded-lg text-sm hover:bg-red-200 transition-colors">
              Delete
            </button>
          </SettingItem>
        </div>
      </div>
    </div>
  );
}
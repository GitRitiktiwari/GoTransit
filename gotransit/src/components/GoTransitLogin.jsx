import React, { useState } from 'react';
import { Eye, EyeOff, Bus, Users, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function GOTransitLogin() {
   const navigate = useNavigate();

   const commuterSignup = () => navigate('/commutersignup');
const driverSignup = () => navigate('/driversignup');
  const [currentView, setCurrentView] = useState('selection'); // selection, commuter, driver
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    busNumber: '',
    driverLicense: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Login attempt:', { type: currentView, data: formData });
  };

  // Selection Screen
  if (currentView === 'selection') {
    return (
      <div className="max-w-sm mx-auto bg-gray-100 min-h-screen flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bus className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">BusTracker</h1>
            <p className="text-gray-600 text-sm">Real-time bus tracking made simple</p>
          </div>

          <div className="space-y-4">
            <button 
              onClick={() => setCurrentView('commuter')}
              className="w-full bg-blue-500 text-white py-4 rounded-xl text-base font-medium hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2"
            >
              <Users className="w-5 h-5" />
              <span>Login as Commuter</span>
            </button>

            <div className="text-center py-2">
              <span className="text-gray-400 text-sm">Or</span>
            </div>

            <button 
              onClick={() => setCurrentView('driver')}
              className="w-full bg-purple-600 text-white py-4 rounded-xl text-base font-medium hover:bg-purple-700 transition-colors flex items-center justify-center space-x-2"
            >
              <Bus className="w-5 h-5" />
              <span>Login as Driver</span>
            </button>
          </div>

          <div className="text-center mt-6">
            <p className="text-gray-600 text-sm">
              Don't have an account? 
              <button className="text-blue-500 font-medium ml-1 hover:underline">
                Sign Up
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Common form layout for both driver and commuter
  return (
    <div className="max-w-sm mx-auto bg-gray-100 min-h-screen p-4">
      {/* Header */}
      <div className="flex items-center justify-between py-4">
        <button 
          onClick={() => setCurrentView('selection')}
          className="p-2 hover:bg-gray-200 rounded-full transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h2 className="text-lg font-semibold text-gray-900">
          {currentView === 'commuter' ? 'Commuter Login' : 'Driver Login'}
        </h2>
        <div className="w-9"></div>
      </div>

      {/* Login Form */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mt-4">
        <div className="text-center mb-6">
          <div className={`w-12 h-12 ${currentView === 'commuter' ? 'bg-blue-500' : 'bg-purple-600'} rounded-full flex items-center justify-center mx-auto mb-3`}>
            {currentView === 'commuter' ? 
              <Users className="w-6 h-6 text-white" /> : 
              <Bus className="w-6 h-6 text-white" />
            }
          </div>
          <h3 className="text-xl font-bold text-gray-900">
            Welcome {currentView === 'commuter' ? 'Commuter' : 'Driver'}
          </h3>
          <p className="text-gray-600 text-sm mt-1">
            {currentView === 'commuter' ? 
              'Track buses in real-time' : 
              'Update your bus location live'
            }
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-colors"
              placeholder="Enter your email"
              required
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-colors"
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Driver-specific fields */}
          {currentView === 'driver' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Bus Number
                </label>
                <input
                  type="text"
                  name="busNumber"
                  value={formData.busNumber}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors"
                  placeholder="e.g., BUS001"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Driver License Number
                </label>
                <input
                  type="text"
                  name="driverLicense"
                  value={formData.driverLicense}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors"
                  placeholder="Enter license number"
                  required
                />
              </div>
            </>
          )}

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center">
              <input type="checkbox" className="rounded border-gray-300 text-blue-500 focus:ring-blue-500" />
              <span className="ml-2 text-gray-600">Remember me</span>
            </label>
            <button type="button" className="text-blue-500 hover:underline">
              Forgot password?
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className={`w-full ${currentView === 'commuter' ? 'bg-blue-500 hover:bg-blue-600' : 'bg-purple-600 hover:bg-purple-700'} text-white py-3 rounded-lg text-base font-medium transition-colors`}
          >
            Login as {currentView === 'commuter' ? 'Commuter' : 'Driver'}
          </button>

          {/* Sign Up Link */}
          <div className="text-center">
            <p className="text-gray-600 text-sm">
              Don't have an account? 
              <button type="button" className="text-blue-500 font-medium ml-1 hover:underline" 
              onClick= {currentView === 'commuter' ? commuterSignup : driverSignup}
              >
                Create {currentView === 'commuter' ? 'Commuter' : 'Driver'} Account
                
               
              </button>
            </p>
          </div>
        </form>
      </div>

      {/* Features Info */}
      <div className="mt-6 bg-white rounded-xl p-4">
        <h4 className="font-semibold text-gray-900 mb-2">
          {currentView === 'commuter' ? 'For Commuters:' : 'For Drivers:'}
        </h4>
        <ul className="text-sm text-gray-600 space-y-1">
          {currentView === 'commuter' ? (
            <>
              <li>• Track bus locations in real-time</li>
              <li>• Get arrival time predictions</li>
              <li>• Set route notifications</li>
              <li>• View bus capacity status</li>
            </>
          ) : (
            <>
              <li>• Update your bus location live</li>
              <li>• Manage route information</li>
              <li>• Report delays or issues</li>
              <li>• View passenger analytics</li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
}
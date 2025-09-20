import React, { useState } from 'react';
import { Eye, EyeOff, Bus, ArrowLeft, Upload, CheckCircle, Shield } from 'lucide-react';

export default function DriverSignup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    busNumber: '',
    driverLicense: '',
    route: '',
    experience: '',
    licenseDocument: null,
    companyId: '',
    supervisorName: '',
    supervisorPhone: ''
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (10MB limit)
      if (file.size > 10 * 1024 * 1024) {
        setErrors({
          ...errors,
          licenseDocument: 'File size must be less than 10MB'
        });
        return;
      }
      setFormData({
        ...formData,
        licenseDocument: file
      });
      // Clear any previous error
      if (errors.licenseDocument) {
        setErrors({
          ...errors,
          licenseDocument: ''
        });
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.busNumber.trim()) newErrors.busNumber = 'Bus number is required';
    if (!formData.driverLicense.trim()) newErrors.driverLicense = 'Driver license number is required';
    if (!formData.route.trim()) newErrors.route = 'Route assignment is required';
    if (!formData.experience) newErrors.experience = 'Experience level is required';
    if (!formData.licenseDocument) newErrors.licenseDocument = 'License document is required';
    if (!formData.companyId.trim()) newErrors.companyId = 'Company ID is required';
    if (!formData.supervisorName.trim()) newErrors.supervisorName = 'Supervisor name is required';
    if (!formData.supervisorPhone.trim()) newErrors.supervisorPhone = 'Supervisor phone is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = () => {
    if (validateForm()) {
      console.log('Driver signup:', formData);
      // Handle signup logic here - send to your backend API
    }
  };

  return (
    <div className="max-w-sm mx-auto bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="bg-purple-600 text-white px-4 py-6">
        <div className="flex items-center mb-4">
          <button className="p-2 hover:bg-purple-700 rounded-full transition-colors mr-3">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-bold">Join as Driver</h1>
        </div>
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
            <Bus className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Drive with Purpose</h2>
            <p className="text-purple-100 text-sm">Help commuters reach safely</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="px-4 py-6">
        <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
          {/* Personal Information Section */}
          <div className="border-b border-gray-100 pb-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
            
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  First Name *
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-3 border ${errors.firstName ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors`}
                  placeholder="John"
                />
                {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Last Name *
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-3 border ${errors.lastName ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors`}
                  placeholder="Doe"
                />
                {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors`}
                placeholder="john.driver@email.com"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border ${errors.phone ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors`}
                placeholder="+1 (555) 123-4567"
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>
          </div>

          {/* Security Section */}
          <div className="border-b border-gray-100 pb-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Security</h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password *
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 pr-12 border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors`}
                  placeholder="Create a strong password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirm Password *
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 pr-12 border ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors`}
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
            </div>
          </div>

          {/* Professional Details Section */}
          <div className="border-b border-gray-100 pb-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Professional Details</h3>
            <p className="text-sm text-gray-600 mb-4">Information about your driving credentials</p>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Bus Number *
              </label>
              <input
                type="text"
                name="busNumber"
                value={formData.busNumber}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border ${errors.busNumber ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors`}
                placeholder="e.g., BUS001, RT-15A"
              />
              {errors.busNumber && <p className="text-red-500 text-xs mt-1">{errors.busNumber}</p>}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Driver License Number *
              </label>
              <input
                type="text"
                name="driverLicense"
                value={formData.driverLicense}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border ${errors.driverLicense ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors`}
                placeholder="Enter license number"
              />
              {errors.driverLicense && <p className="text-red-500 text-xs mt-1">{errors.driverLicense}</p>}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Assigned Route *
              </label>
              <input
                type="text"
                name="route"
                value={formData.route}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border ${errors.route ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors`}
                placeholder="e.g., Route 15A - Downtown to Airport"
              />
              {errors.route && <p className="text-red-500 text-xs mt-1">{errors.route}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Years of Driving Experience *
              </label>
              <select
                name="experience"
                value={formData.experience}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border ${errors.experience ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors`}
              >
                <option value="">Select your experience level</option>
                <option value="0-1">0-1 years</option>
                <option value="2-5">2-5 years</option>
                <option value="6-10">6-10 years</option>
                <option value="10+">10+ years</option>
              </select>
              {errors.experience && <p className="text-red-500 text-xs mt-1">{errors.experience}</p>}
            </div>
          </div>

          {/* Document Upload Section */}
          <div className="border-b border-gray-100 pb-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Document Verification</h3>
            <p className="text-sm text-gray-600 mb-4">Upload your driver license for verification</p>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Driver License Document *
              </label>
              <div className={`border-2 ${errors.licenseDocument ? 'border-red-500' : 'border-dashed border-gray-300'} rounded-lg p-6 text-center hover:border-purple-400 transition-colors`}>
                <input
                  type="file"
                  onChange={handleFileUpload}
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="hidden"
                  id="license-upload"
                />
                <label htmlFor="license-upload" className="cursor-pointer">
                  {formData.licenseDocument ? (
                    <div className="flex items-center justify-center space-x-2 text-green-600">
                      <CheckCircle className="w-6 h-6" />
                      <div>
                        <p className="font-medium">{formData.licenseDocument.name}</p>
                        <p className="text-sm text-gray-500">Click to change</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center space-y-3">
                      <Upload className="w-10 h-10 text-gray-400" />
                      <div>
                        <p className="font-medium text-gray-700">Upload License Document</p>
                        <p className="text-sm text-gray-500">PDF, JPG, PNG up to 10MB</p>
                      </div>
                    </div>
                  )}
                </label>
              </div>
              {errors.licenseDocument && <p className="text-red-500 text-xs mt-2">{errors.licenseDocument}</p>}
            </div>
          </div>

          {/* Company Information Section */}
          <div className="border-b border-gray-100 pb-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Company Information</h3>
            <p className="text-sm text-gray-600 mb-4">Details about your employment</p>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Company/Organization ID *
              </label>
              <input
                type="text"
                name="companyId"
                value={formData.companyId}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border ${errors.companyId ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors`}
                placeholder="Enter company ID or code"
              />
              {errors.companyId && <p className="text-red-500 text-xs mt-1">{errors.companyId}</p>}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Supervisor Name *
              </label>
              <input
                type="text"
                name="supervisorName"
                value={formData.supervisorName}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border ${errors.supervisorName ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors`}
                placeholder="Your supervisor's name"
              />
              {errors.supervisorName && <p className="text-red-500 text-xs mt-1">{errors.supervisorName}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Supervisor Phone Number *
              </label>
              <input
                type="tel"
                name="supervisorPhone"
                value={formData.supervisorPhone}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border ${errors.supervisorPhone ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors`}
                placeholder="Supervisor's contact number"
              />
              {errors.supervisorPhone && <p className="text-red-500 text-xs mt-1">{errors.supervisorPhone}</p>}
            </div>
          </div>

          {/* Terms and Create Account */}
          <div className="pt-4">
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
              <div className="flex items-start space-x-2">
                <Shield className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-medium text-amber-800">Verification Process</h4>
                  <p className="text-xs text-amber-700 mt-1">
                    Your application will be reviewed within 24-48 hours. You'll receive an email confirmation once approved.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-2 mb-6">
              <input 
                type="checkbox" 
                required
                className="mt-1 rounded border-gray-300 text-purple-500 focus:ring-purple-500"
              />
              <p className="text-sm text-gray-600">
                I agree to the{' '}
                <button type="button" className="text-purple-600 hover:underline font-medium">
                  Driver Terms of Service
                </button>
                {' '}and{' '}
                <button type="button" className="text-purple-600 hover:underline font-medium">
                  Privacy Policy
                </button>
              </p>
            </div>

            <button
              onClick={handleSignup}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Submit Driver Application
            </button>

            <div className="text-center mt-4">
              <p className="text-gray-600 text-sm">
                Already have a driver account? 
                <button className="text-purple-600 font-medium ml-1 hover:underline">
                  Sign In
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Preview */}
      <div className="px-4 pb-6">
        <div className="bg-purple-50 rounded-xl p-4">
          <h4 className="font-semibold text-purple-900 mb-3 flex items-center">
            <Bus className="w-5 h-5 mr-2" />
            What you'll get as a Driver:
          </h4>
          <ul className="text-sm text-purple-800 space-y-2">
            <li className="flex items-start">
              <span className="text-purple-500 mr-2">✓</span>
              Easy location sharing with passengers
            </li>
            <li className="flex items-start">
              <span className="text-purple-500 mr-2">✓</span>
              Route management dashboard
            </li>
            <li className="flex items-start">
              <span className="text-purple-500 mr-2">✓</span>
              Real-time passenger count updates
            </li>
            <li className="flex items-start">
              <span className="text-purple-500 mr-2">✓</span>
              Emergency assistance features
            </li>
            <li className="flex items-start">
              <span className="text-purple-500 mr-2">✓</span>
              Performance analytics and reports
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
                
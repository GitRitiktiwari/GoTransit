import React from 'react'

const Navbar = () => {
  return (
   <nav className="flex bg-gray-200 p-4 shadow-md rounded-x1 mx-2 my-2">
    <div className="container mx-auto flex items-center justify-between">
        {/* Left Section: Logo */}
        <div className="flex items-center space-x-4">
          <a href="#" className="text-2xl font-bold text-gray-800">
            GO-Transit
          </a>
        </div>

        {/* Right Section: Links and Mobile Menu Button */}
        <div className="flex items-center space-x-4">
          {/* Desktop Links */}
          <div className="hidden md:flex space-x-4 items-center">
            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors duration-200">
              Login
            </a>
            <a href="#" className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors duration-200">
              Sign up
            </a>
          </div>
          </div>
        </div>
     
    

   </nav>
  )
}

export default Navbar

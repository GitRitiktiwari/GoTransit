import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import './App.css'
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import GOTransitLogin from './components/GoTransitLogin';
import CommuterSignup from './components/CommuterSignup';
import DriverSignup from './components/DriverSignup';
import Settings from './components/Settings';
import TabNavigator from './components/TabNavigator';
import ForWeb from './components/ForWeb';
import { useScreenSize } from './Hooks/useScreenSize';


function App() {
  return (
    
    <Router>
      <div className="App min-h-screen pb-16 relative">
        
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<GOTransitLogin />} />
          <Route path="/commutersignup" element={<CommuterSignup />} />
          <Route path="/driversignup" element={<DriverSignup/>} />
          <Route path='/settings' element=
          {<Settings/>} />
        </Routes>
     
      </div>
    </Router>
  )

}

export default App

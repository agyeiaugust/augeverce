import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import MainContent from './components/MainContent';
import Students from './components/Students'; // Import the new Students page

// Inside your <Routes>



function Dashboard({ setAuth }) {
  return (
    <div>
      <Header />
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <div style={{ flex: 1, padding: '1rem' }}>
          <Routes>
            <Route path="/" element={<MainContent title="Dashboard Home" />} />
            
            <Route path="students" element={<Students />} />
            <Route path="teachers" element={<MainContent title="Teachers" />} />
            <Route path="classes" element={<MainContent title="Classes" />} />
            <Route path="students" element={<MainContent title="Students" />} />
          </Routes>
        </div>
      </div>
      <Footer setAuth={setAuth} />
    </div>
  );
}

export default Dashboard;

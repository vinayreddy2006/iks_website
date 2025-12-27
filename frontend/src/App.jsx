import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import People from './pages/People';
import Admin from './pages/Admin';
import Home from './pages/Home';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      {/* GLOBAL STYLES: Cream Background, Standard Font, Dark Text */}
      <div className="flex flex-col min-h-screen bg-[#FFFDF5] text-stone-800 font-sans">

        <Navbar />

        <main className="flex-grow">
          <Routes>
            {/* <Route path="/" element={
              <div className="h-96 flex flex-col items-center justify-center text-center px-4">
                <h1 className="text-4xl font-serif text-orange-800 font-bold mb-4">Welcome to IKS Center</h1>
                <p className="text-gray-600 max-w-lg">
                  Indian Knowledge Systems Division at NIT Raipur.
                </p>
              </div>
            } /> */}
            <Route path="/" element={<Home />} />
            <Route path="/people" element={<People />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
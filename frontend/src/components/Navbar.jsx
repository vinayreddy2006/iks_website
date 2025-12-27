import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();

    // Helper function to check if link is active
    const isActive = (path) => {
        return location.pathname === path
            ? "text-orange-700 font-bold border-b-2 border-orange-700"
            : "text-gray-700 hover:text-orange-600 transition";
    };

    return (
        <nav className="bg-white shadow-sm border-b border-orange-50 py-4">
            {/* 1. 'container mx-auto' centers the whole block in the middle of the screen.
         2. 'max-w-7xl' makes it wider than the default container.
      */}
            <div className="container mx-auto max-w-7xl px-4">

                {/* Top Header Section - CENTERED */}
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-4 text-center">
                    <img
                        src="https://upload.wikimedia.org/wikipedia/en/1/1f/National_Institute_of_Technology%2C_Raipur_Logo.png"
                        alt="NITRR Logo"
                        className="h-20 w-20"
                    />
                    <div className="text-center md:text-left">
                        <h1 className="text-2xl md:text-3xl font-bold text-orange-700 font-serif">
                            Center for Indian Knowledge Systems (IKS)
                        </h1>
                        <p className="text-sm font-bold text-gray-500 tracking-wider mt-1">
                            NATIONAL INSTITUTE OF TECHNOLOGY RAIPUR
                        </p>
                    </div>
                </div>

                {/* Navigation Links - CENTERED */}
                <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-sm font-semibold text-gray-700 mt-6 border-t border-gray-100 pt-4">
                    <Link to="/" className={isActive("/")}>Home</Link>
                    <Link to="/people" className={isActive("/people")}>People</Link>
                    <a href="#" className="hover:text-orange-600 transition">Academics</a>
                    <a href="#" className="hover:text-orange-600 transition">Research ▾</a>
                    <a href="#" className="hover:text-orange-600 transition">Knowledge Repository</a>
                    <a href="#" className="hover:text-orange-600 transition">Upcoming & In News</a>
                    <a href="#" className="hover:text-orange-600 transition">Collaborators</a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
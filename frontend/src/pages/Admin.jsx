import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AddPersonForm from '../components/AddPersonForm';

const Admin = () => {
    const navigate = useNavigate();

    useEffect(() => {
        // Check if password exists in storage
        const token = localStorage.getItem('adminToken');
        if (!token) {
            navigate('/login'); // Kick them out!
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        navigate('/login');
    };

    return (
        <div className="py-10 px-4 min-h-screen bg-stone-50">
            <div className="container mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800 font-serif">Admin Dashboard</h1>
                    <button onClick={handleLogout} className="text-red-600 font-bold hover:underline">Logout</button>
                </div>

                <AddPersonForm />

                <div className="text-center mt-8">
                    <a href="/people" className="text-blue-600 underline">View Live Page</a>
                </div>
            </div>
        </div>
    );
};

export default Admin;
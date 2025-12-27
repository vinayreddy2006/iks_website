import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // Don't forget to import axios!
import { BASE_URL } from '../api';

const Login = () => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // 1. ASK THE SERVER: "Is this password valid?"
            await axios.post(
                `${BASE_URL}/api/people/verify`,
                {}, // Empty body
                { headers: { 'admin-token': password } } // Send password in header
            );

            // 2. IF SUCCESS: Save password and Go to Admin
            localStorage.setItem('adminToken', password);
            navigate('/admin');

        } catch (err) {
            // 3. IF ERROR: Stay here and show message
            setError('Incorrect Password. Access Denied.');
            setPassword(''); // Clear the wrong password
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#FFFDF5]">
            <div className="bg-white p-8 rounded-xl shadow-md border border-orange-100 w-full max-w-md">
                <h2 className="text-2xl font-serif font-bold text-center text-orange-800 mb-6">Admin Login</h2>

                {/* Error Message */}
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4 text-sm font-bold text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Enter Admin Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded focus:border-orange-500 focus:outline-none"
                            placeholder="••••••••"
                        />
                    </div>
                    <button
                        disabled={loading}
                        className={`w-full text-white py-3 rounded-lg font-bold transition ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-orange-700 hover:bg-orange-800'
                            }`}
                    >
                        {loading ? 'Verifying...' : 'Access Dashboard'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
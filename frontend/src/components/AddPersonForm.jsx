import React, { useState } from 'react';
import axios from 'axios';
import { BASE_URL } from '../api';

const AddPersonForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        role: '',
        emailInput: '',
        emails: [],
        image: '',
        priority: 10,
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const addEmail = () => {
        if (formData.emailInput && !formData.emails.includes(formData.emailInput)) {
            setFormData({
                ...formData,
                emails: [...formData.emails, formData.emailInput],
                emailInput: ''
            });
        }
    };

    const removeEmail = (email) => {
        setFormData({
            ...formData,
            emails: formData.emails.filter(e => e !== email)
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        // 1. Get the secret password from browser storage
        const token = localStorage.getItem('adminToken');

        if (!token) {
            setMessage('Error: You are not logged in.');
            setLoading(false);
            return;
        }

        try {
            // 2. Prepare the data
            const payload = {
                name: formData.name,
                role: formData.role,
                emails: formData.emails,
                image: formData.image,
                priority: parseInt(formData.priority)
            };

            // 3. Prepare the configuration with the Secret Header
            const config = {
                headers: {
                    'admin-token': token // This matches the 'req.headers' check in your backend
                }
            };

            // 4. Send the request with the config
            await axios.post(`${BASE_URL}/api/people`, payload, config);

            setMessage('Success: Member added!');
            setFormData({ name: '', role: '', emailInput: '', emails: [], image: '', priority: 10 });

        } catch (error) {
            console.error(error);
            // Check if it's a 401 (Unauthorized) error
            if (error.response && error.response.status === 401) {
                setMessage('Error: Invalid Admin Password. Please log in again.');
            } else {
                setMessage('Error: Failed to add member. Check server.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded shadow border border-orange-100 max-w-xl mx-auto">
            <h3 className="text-xl font-bold text-orange-800 mb-4 font-serif">Add New Member</h3>

            {/* Dynamic Message Box */}
            {message && (
                <p className={`mb-4 text-sm font-bold p-2 rounded ${message.includes('Success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                    {message}
                </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className="w-full p-2 border rounded focus:border-orange-500 focus:outline-none"
                    required
                />

                <input
                    type="text"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    placeholder="Role (e.g. Coordinator)"
                    className="w-full p-2 border rounded focus:border-orange-500 focus:outline-none"
                    required
                />

                <input
                    type="number"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    placeholder="Priority (1=High)"
                    className="w-full p-2 border rounded focus:border-orange-500 focus:outline-none"
                />

                <input
                    type="text"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    placeholder="Image URL (Optional)"
                    className="w-full p-2 border rounded focus:border-orange-500 focus:outline-none"
                />

                {/* Email Section */}
                <div className="flex gap-2">
                    <input
                        type="email"
                        name="emailInput"
                        value={formData.emailInput}
                        onChange={handleChange}
                        placeholder="Email"
                        className="flex-1 p-2 border rounded focus:border-orange-500 focus:outline-none"
                    />
                    <button
                        type="button"
                        onClick={addEmail}
                        className="bg-gray-200 px-4 rounded hover:bg-gray-300 transition"
                    >
                        Add
                    </button>
                </div>

                <div className="flex flex-wrap gap-2 text-sm">
                    {formData.emails.map(email => (
                        <span key={email} className="bg-orange-100 px-2 py-1 rounded flex items-center gap-2 text-orange-800 border border-orange-200">
                            {email}
                            <button
                                type="button"
                                onClick={() => removeEmail(email)}
                                className="text-red-500 font-bold ml-1 hover:text-red-700"
                            >
                                ×
                            </button>
                        </span>
                    ))}
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full text-white py-2 rounded font-bold transition ${loading ? 'bg-orange-400 cursor-not-allowed' : 'bg-orange-600 hover:bg-orange-700'
                        }`}
                >
                    {loading ? 'Adding...' : 'Submit Member'}
                </button>
            </form>
        </div>
    );
};

export default AddPersonForm;
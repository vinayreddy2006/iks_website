import React, { useEffect, useState } from 'react';
import axios from 'axios';
import TeamCard from '../components/TeamCard';
import { BASE_URL } from '../api';

const People = () => {
    const [people, setPeople] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTeam = async () => {
            try {
                const res = await axios.get(`${BASE_URL}/api/people`);
                setPeople(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchTeam();
    }, []);

    if (loading) return <div className="text-center py-20 text-orange-600 font-bold">Loading Team Data...</div>;

    const headOfCenter = people.filter(p => p.priority === 1 || p.role.toLowerCase().includes('chairperson'));
    const faculty = people.filter(p => p.priority !== 1 && !p.role.toLowerCase().includes('chairperson'));

    return (
        <div className="container mx-auto px-4 py-10">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-serif text-orange-700 font-bold mb-2 inline-block border-b-2 border-orange-200 pb-1">
                    Our Team
                </h2>
                <p className="text-gray-500 mt-2">The minds behind the Center for Indian Knowledge Systems</p>
            </div>

            {headOfCenter.length > 0 && (
                <div className="mb-16">
                    <h3 className="text-2xl font-serif text-center text-blue-900 font-bold mb-8">Head of Center</h3>
                    <div className="flex justify-center">
                        {headOfCenter.map(person => <TeamCard key={person._id} person={person} isHead={true} />)}
                    </div>
                </div>
            )}

            <div>
                <h3 className="text-2xl font-serif text-left text-blue-900 font-bold mb-6 pl-2 border-l-4 border-orange-400">
                    Faculty & Associates
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {faculty.map(person => <TeamCard key={person._id} person={person} />)}
                </div>
            </div>
        </div>
    );
};

export default People;
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="bg-[#FFFDF5]">
            {/* Hero Section */}
            <div className="relative bg-orange-900 text-white py-20 px-4 overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.nitrr.ac.in/images/nitrr_gate.jpg')] bg-cover bg-center"></div>
                <div className="relative container mx-auto text-center z-10">
                    <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
                        Indian Knowledge Systems
                    </h1>
                    <p className="text-xl md:text-2xl text-orange-100 max-w-2xl mx-auto mb-8 font-light">
                        Bridging ancient wisdom with modern technology at NIT Raipur.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link to="/people" className="bg-white text-orange-900 px-6 py-3 rounded-full font-bold hover:bg-orange-50 transition">
                            Meet Our Team
                        </Link>
                        <button className="border-2 border-white px-6 py-3 rounded-full font-bold hover:bg-white hover:text-orange-900 transition">
                            Explore Research
                        </button>
                    </div>
                </div>
            </div>

            {/* Intro Section */}
            <div className="container mx-auto py-16 px-4 text-center">
                <h2 className="text-3xl font-serif font-bold text-orange-800 mb-6">About the Center</h2>
                <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed text-lg">
                    The Center for Indian Knowledge Systems (IKS) at NIT Raipur aims to promote interdisciplinary research
                    that connects rich Indian heritage with contemporary scientific advancements. We focus on
                    Vedic Mathematics, Ancient Architecture, Manuscriptology, and more.
                </p>
            </div>

            {/* Quick Stats/Features Grid */}
            <div className="bg-orange-50 py-16">
                <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
                    <FeatureCard title="Research" desc="Exploring ancient manuscripts and scientific validation." icon="📜" />
                    <FeatureCard title="Education" desc="Curriculum development and elective courses for students." icon="🎓" />
                    <FeatureCard title="Outreach" desc="Workshops and seminars to spread awareness." icon="🤝" />
                </div>
            </div>
        </div>
    );
};

const FeatureCard = ({ title, desc, icon }) => (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-orange-100 text-center hover:shadow-md transition">
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="text-xl font-bold text-gray-800 mb-2 font-serif">{title}</h3>
        <p className="text-gray-600">{desc}</p>
    </div>
);

export default Home;
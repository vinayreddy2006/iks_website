import React from 'react';

const Footer = () => {
    return (
        // UPDATES:
        // 1. Removed 'border-t-4 border-orange-600' (The bad color line is gone)
        // 2. Changed background to '#9a3412' (Orange-800/700 mix) - Lighter and warmer
        <footer className="bg-[#9a3412] text-orange-50 pt-12 pb-8 mt-auto">
            <div className="container mx-auto px-4 max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">

                {/* Column 1: Address */}
                <div className="text-center md:text-left">
                    <h4 className="font-bold text-xl mb-4 text-white font-serif">Contact Us</h4>
                    <p className="leading-relaxed opacity-90 text-orange-100">
                        Center for Indian Knowledge Systems<br />
                        NIT Raipur, G.E. Road<br />
                        Chhatisgarh - 492010
                    </p>
                    <p className="mt-4 text-white">
                        <span className="font-bold">Email:</span> ciks@nitrr.ac.in
                    </p>
                </div>

                {/* Column 2: Quick Links */}
                <div className="text-center">
                    <h4 className="font-bold text-xl mb-4 text-white font-serif">Quick Links</h4>
                    <ul className="space-y-3 opacity-90 text-orange-100">
                        <li><a href="#" className="hover:text-white hover:underline transition">NITRR Main Website</a></li>
                        <li><a href="#" className="hover:text-white hover:underline transition">Ministry of Education</a></li>
                        <li><a href="/admin" className="hover:text-white hover:underline transition">Admin Login</a></li>
                    </ul>
                </div>

                {/* Column 3: Copyright */}
                <div className="text-center md:text-right flex flex-col items-center md:items-end justify-center">
                    <p className="opacity-80 text-xs text-orange-200">
                        © {new Date().getFullYear()} IKS Center, NIT Raipur.<br />
                        All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
import React from 'react';

const TeamCard = ({ person, isHead }) => {
    return (
        <div className={`bg-white rounded-xl shadow-md p-6 text-center border-t-4 ${isHead ? 'border-orange-600 w-full md:w-1/3 mx-auto transform md:scale-105' : 'border-gray-200'} hover:shadow-xl transition duration-300`}>
            <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-2 border-orange-100 p-1">
                <img
                    src={person.image || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
                    alt={person.name}
                    className="w-full h-full object-cover rounded-full"
                />
            </div>

            <h4 className="text-xl font-bold text-gray-800 mb-2 font-serif">{person.name}</h4>

            <div className="bg-orange-50 px-3 py-1 rounded-full text-xs md:text-sm text-orange-900 font-semibold mb-4 inline-block border border-orange-100">
                {person.role}
            </div>

            <div className="space-y-1 border-t border-gray-50 pt-3">
                {person.emails.map((email, index) => (
                    <p key={index} className="text-sm text-gray-500 hover:text-blue-600 transition cursor-pointer">
                        ✉ {email}
                    </p>
                ))}
            </div>
        </div>
    );
};

export default TeamCard;
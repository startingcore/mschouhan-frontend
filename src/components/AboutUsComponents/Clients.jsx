import React from 'react';
import AdaniLogo from '../../assets/AdobeLogo.png'; // Using placeholder - need actual logos

const Clients = () => {
    const clients = [
        "Adani Renewables", "ACME", "Serentica", "Sterlite Power", 
        "Inox Wind", "NTPC", "Wind World", "ReNew Power", 
        "Powergrid", "Suzlon", "BHEL", "GE", "G2 Power", "Tata Power"
    ];

    return (
        <div id="clients" className="py-16 px-4 bg-white">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#56B444] mb-12">
                    Our Clients
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {clients.map((client, index) => (
                        <div key={index} className="p-6 bg-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow flex items-center justify-center">
                            <span className="text-lg font-semibold text-gray-700">{client}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Clients;

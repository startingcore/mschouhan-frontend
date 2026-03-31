// src/components/IntegratedServices.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ServicesData } from '../data/ServicesData';
import HomeImg2 from '../assets/HomeImg2.jpg';

// Use the real client logos for the scrolling banner
import adaniLogo     from '../assets/adani.jpg';
import acmeLogo      from '../assets/acme.jpg';
import ntpcLogo      from '../assets/ntpc.jpg';
import inoxLogo      from '../assets/inoxwind.jpg';
import renewLogo     from '../assets/renew power.jpg';
import suzlonLogo    from '../assets/suzlon.jpg';
import bhelLogo      from '../assets/bhel.jpg';
import geLogo        from '../assets/ge.jpg';
import tataLogo      from '../assets/tata power.jpg';
import powergridLogo from '../assets/powergrid.jpg';

const IntegratedServices = ({ onViewService }) => {
    const navigate = useNavigate();
    const [currentSlide, setCurrentSlide] = useState(0);
    const [hoveredCard, setHoveredCard] = useState(null);

    const logos = [
        { src: adaniLogo,     alt: 'Adani Green Energy' },
        { src: acmeLogo,      alt: 'ACME Solar' },
        { src: ntpcLogo,      alt: 'NTPC' },
        { src: inoxLogo,      alt: 'INOX Wind' },
        { src: renewLogo,     alt: 'ReNew Power' },
        { src: suzlonLogo,    alt: 'Suzlon' },
        { src: bhelLogo,      alt: 'BHEL' },
        { src: geLogo,        alt: 'GE' },
        { src: tataLogo,      alt: 'Tata Power' },
        { src: powergridLogo, alt: 'PowerGrid' },
    ];

    // carousel logic using ServicesData
    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % ServicesData.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + ServicesData.length) % ServicesData.length);
    };

    const getVisibleServices = () => {
        const visible = [];
        for (let i = 0; i < 3; i++) {
            const index = (currentSlide + i) % ServicesData.length;
            visible.push({ ...ServicesData[index], originalIndex: index });
        }
        return visible;
    };

    const handleExplore = (serviceTitle) => {
        navigate(`/services?title=${encodeURIComponent(serviceTitle)}`);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
            {/* Header Section */}
            <div className="container w-full mx-auto justify-center px-4 p-16 lg:p-24">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
                    <div className="lg:max-w-xl mb-8 lg:mb-2">
                        <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#56B444] mb-1 leading-tight">
                            Our Integrated Services
                        </h1>
                        <p className="text-lg lg:text-lg text-gray-600 leading-relaxed">
                            Delivering comprehensive civil and electrical
                        </p>
                        <p className="text-lg lg:text-lg text-gray-600 leading-relaxed">
                            infrastructure solutions from groundwork to grid connection.
                        </p>
                    </div>
                    <div className="flex flex-col-reverse">
                        <button
                            onClick={onViewService}
                            className="bg-[#007FBE] hover:bg-blue-500 text-white px-8 py-4 rounded-full text-normal transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                        >
                            View All Services
                        </button>
                    </div>
                </div>

                {/* Services Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                    {getVisibleServices().map((service, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                            onMouseEnter={() => setHoveredCard(service.originalIndex)}
                            onMouseLeave={() => setHoveredCard(null)}
                        >
                            <div className="relative h-110 overflow-hidden">
                                <img
                                    src={HomeImg2}
                                    alt={service.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                {/* Dark Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                                {/* Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white text-center">
                                    <h3 className="text-xl lg:text-2xl font-bold mb-2">
                                        {service.title}
                                    </h3>

                                    {/* Description + Button (on hover) */}
                                    <div
                                        className={`transition-all duration-500 ${hoveredCard === service.originalIndex
                                                ? 'opacity-100 translate-y-0 max-h-32'
                                                : 'opacity-0 translate-y-4 max-h-0'
                                            }`}
                                    >
                                        <p className="text-sm mb-4 leading-relaxed">{service.details}</p>
                                        <button
                                            onClick={() => handleExplore(service.title)}
                                            className="bg-[#189EFF] hover:bg-blue-600 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95"
                                        >
                                            Explore
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Client Logos scrolling banner */}
                <div className="bg-white shadow-lg p-6 rounded-xl overflow-hidden">
                    <p className="text-center text-xs text-gray-400 uppercase tracking-widest mb-4 font-semibold">Trusted By</p>
                    <div className="overflow-hidden">
                        <div className="flex animate-scroll space-x-12 lg:space-x-16">
                            {[...logos, ...logos].map((logo, index) => (
                                <div
                                    key={index}
                                    className="flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity duration-300"
                                >
                                    <img
                                        src={logo.src}
                                        alt={logo.alt}
                                        className="h-10 lg:h-12 object-contain"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Custom CSS for scrolling animation */}
            <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
        </div>
    );
};

export default IntegratedServices;

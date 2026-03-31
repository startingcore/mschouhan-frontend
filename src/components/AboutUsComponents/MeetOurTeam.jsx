import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Facebook, Instagram, Linkedin } from 'lucide-react';
import ImgManohar from '../../assets/manohar singh.jpg';
import ImgKrishna from '../../assets/krishna dubey.jpg';
import ImgJK from '../../assets/jk sharma.jpg';
import ImgJay from '../../assets/jay agrawal.jpg';
import ImgAidan from '../../assets/aiden singh.jpg';
import ImgYogender from '../../assets/yogendra.jpg';
import ImgShankar from '../../assets/shankar.jpg';
import ImgMangu from '../../assets/mangu.jpg';
import ImgKashif from '../../assets/kashif.jpg';

const MeetOurTeam = () => {
    const [currentPage, setCurrentPage] = useState(0);
    const [hoveredCard, setHoveredCard] = useState(null);

    const teamMembers = [
        {
            name: "Manohar Singh Chouhan",
            role: "Managing Director",
            quote: "",
            image: ImgManohar
        },
        {
            name: "Krishna Dubey",
            role: "CEO",
            quote: "Our focus remains on delivering exceptional quality and exceeding expectations, while embracing innovation and technology to improve our processes. We are proud of our dedicated team.",
            image: ImgKrishna
        },
        {
            name: "JK Sharma",
            role: "General Manager Project and Tendering",
            quote: "The foundation of progress is laid on the blueprint of civil engineer",
            image: ImgJK
        },
        {
            name: "Jay Agrwal",
            role: "Account Manager",
            quote: "A business professional who acts as a liaison between a company and its clients",
            image: ImgJay
        },
        {
            name: "Aidan Singh",
            role: "Finance Manager",
            quote: "Finance turns numbers into actionable insights",
            image: ImgAidan
        },
        {
            name: "Yogender Singh",
            role: "Project Manager (Rajasthan)",
            quote: "The art of creating opportunities and building relationships that turn potential into growth and vision into success",
            image: ImgYogender
        },
        {
            name: "Shankar Singh",
            role: "Land Acquisition & Liasioning Head",
            quote: "Bridge between vision and reality, where understanding local needs, building trust, and navigating complexities pave the way for successful project execution",
            image: ImgShankar
        },
        {
            name: "Mangu Singh",
            role: "ROW Head",
            quote: "Building bridges—connecting people, understanding communities, and fostering collaboration basic requirment for smooth project execution",
            image: ImgMangu
        },
        {
            name: "Kashif Malik",
            role: "HR & Admin Head",
            quote: "On site & corporate massage program can improve employee well being reduce stress boost productivity and enhance morale",
            image: ImgKashif
        }
    ];

    const itemsPerPage = 6;
    const totalPages = Math.ceil(teamMembers.length / itemsPerPage);

    const getCurrentPageMembers = () => {
        const start = currentPage * itemsPerPage;
        const end = start + itemsPerPage;
        return teamMembers.slice(start, end);
    };

    const nextPage = () => {
        setCurrentPage((prev) => (prev + 1) % totalPages);
    };

    const prevPage = () => {
        setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
    };

    const handleSocialClick = (platform, memberName) => {
        console.log(`Opening ${platform} for ${memberName}`);
        // Add your social media link logic here
    };

    return (
        <div id="our-team" className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 py-16 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12">
                    <div className="mb-6 lg:mb-0">
                        <h1 className="text-3xl sm:4xl lg:text-5xl font-bold text-[#007FBE] mb-4">
                            CONTRIBUTORS
                        </h1>
                        <p className="text-gray-700 text-base lg:text-lg max-w-2xl leading-relaxed">
                            Get to know the visionaries who propel our success through their unparalleled
                            expertise, steady passion, and relentless pursuit of excellence.
                        </p>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex gap-3">
                        <button
                            onClick={prevPage}
                            className="w-8 h-8 md:w-12 md:h-12  rounded-full border-2 border-gray-800 flex items-center justify-center hover:bg-white hover:shadow-lg transition-all duration-300 transform hover:scale-110 active:scale-95"
                            aria-label="Previous page"
                        >
                            <ChevronLeft className="w-6 h-6 text-gray-800" />
                        </button>
                        <button
                            onClick={nextPage}
                            className="w-8 h-8 md:w-12 md:h-12 rounded-full border-2 border-gray-800 flex items-center justify-center hover:bg-white hover:shadow-lg transition-all duration-300 transform hover:scale-110 active:scale-95"
                            aria-label="Next page"
                        >
                            <ChevronRight className="w-6 h-6 text-gray-800" />
                        </button>
                    </div>
                </div>

                {/* Team Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {getCurrentPageMembers().map((member, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-lg shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden"
                            onMouseEnter={() => setHoveredCard(index)}
                            onMouseLeave={() => setHoveredCard(null)}
                        >
                            <div className="flex flex-col sm:flex-row items-center sm:items-start p-6 gap-4">
                                {/* Profile Image */}
                                <div className="relative flex-shrink-0">
                                    <div className="w-32 h-32 rounded-lg overflow-hidden bg-gray-200 transform transition-transform duration-500 hover:scale-105">
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    {hoveredCard === index && (
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#56B444]/20 to-transparent rounded-lg animate-pulse"></div>
                                    )}
                                </div>

                                {/* Member Info */}
                                <div className="flex-1 text-center sm:text-left">
                                    <h3 className="text-lg lg:text-xl font-bold text-[#007FBE] mb-1 transition-colors duration-300">
                                        {member.name}
                                    </h3>
                                    <p className="text-xs lg:text-sm text-[#56B444] font-semibold uppercase mb-2">
                                        {member.role}
                                    </p>
                                    {member.quote && (
                                        <p className="text-xs text-gray-600 italic leading-relaxed mb-3 uppercase font-medium">
                                            {member.quote}
                                        </p>
                                    )}

                                    {/* Social Icons */}
                                    <div className="flex gap-3 justify-center sm:justify-start">
                                        <button
                                            onClick={() => handleSocialClick('Facebook', member.name)}
                                            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-[#1877F2] hover:bg-blue-50 transition-all duration-300 transform hover:scale-125 active:scale-95"
                                            aria-label="Facebook"
                                        >
                                            <Facebook className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleSocialClick('Instagram', member.name)}
                                            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-[#E4405F] hover:bg-pink-50 transition-all duration-300 transform hover:scale-125 active:scale-95"
                                            aria-label="Instagram"
                                        >
                                            <Instagram className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleSocialClick('LinkedIn', member.name)}
                                            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-[#0A66C2] hover:bg-blue-50 transition-all duration-300 transform hover:scale-125 active:scale-95"
                                            aria-label="LinkedIn"
                                        >
                                            <Linkedin className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom accent line with animation */}
                            <div className="h-1 bg-gradient-to-r from-[#56B444] to-[#7B68EE] transform origin-left transition-transform duration-500"
                                style={{
                                    transform: hoveredCard === index ? 'scaleX(1)' : 'scaleX(0)'
                                }}>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Page Indicator */}
                <div className="flex justify-center items-center gap-2 mt-12">
                    {Array.from({ length: totalPages }).map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentPage(index)}
                            className={`h-2 rounded-full transition-all duration-300 ${currentPage === index
                                    ? 'w-8 bg-[#56B444]'
                                    : 'w-2 bg-gray-300 hover:bg-gray-400'
                                }`}
                            aria-label={`Go to page ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MeetOurTeam;
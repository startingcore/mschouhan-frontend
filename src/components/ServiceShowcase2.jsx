// src/components/ServicesShowcase2.jsx
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ServicesData } from '../data/ServicesData';
import SubstationProject from '../assets/HomeImg2.jpg';

const ServicesShowcase2 = ({ onViewService }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState({});
    const navigate = useNavigate();

    const handleViewClick = (serviceTitle) => {
        navigate(`/services?title=${encodeURIComponent(serviceTitle)}`);
    };

    // Reuse shared placeholder/demo images (or you can map unique ones later)
    const sharedImages = [
        {
            src: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=600&fit=crop",
            label: "Solar EPC Solutions",
        },
        {
            src: SubstationProject,
            label: "Substations & Civil",
        },
        {
            src: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=800&h=600&fit=crop",
            label: "Wind Energy Infrastructure",
        },
        {
            src: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=600&fit=crop",
            label: "Civil Construction",
        },
    ];

    // Attach images to each service dynamically
    const services = ServicesData.map(service => ({
        ...service,
        images: sharedImages,
    }));

    const handlePrevImage = (serviceIndex) => {
        setCurrentImageIndex(prev => {
            const currentIndex = prev[serviceIndex] || 0;
            const newIndex = currentIndex === 0 ? services[serviceIndex].images.length - 2 : currentIndex - 2;
            return { ...prev, [serviceIndex]: Math.max(0, newIndex) };
        });
    };

    const handleNextImage = (serviceIndex) => {
        setCurrentImageIndex(prev => {
            const currentIndex = prev[serviceIndex] || 0;
            const maxIndex = services[serviceIndex].images.length - 2;
            const newIndex = currentIndex + 2;
            return { ...prev, [serviceIndex]: Math.min(maxIndex, newIndex) };
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-16 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Back Button */}
                <div className="mb-6">
                    <button
                        onClick={onViewService}
                        className="flex items-center gap-2 text-gray-700 hover:text-[#189EFF] font-medium transition-all duration-300"
                    >
                        <ChevronLeft className="w-5 h-5" />
                        Back
                    </button>
                </div>

                {/* Services List */}
                <div className="space-y-8">
                    {services.map((service, index) => {
                        const startIndex = currentImageIndex[index] || 0;
                        const displayImages = service.images.slice(startIndex, startIndex + 2);
                        const canGoPrev = startIndex > 0;
                        const canGoNext = startIndex < service.images.length - 2;

                        return (
                            <div
                                key={index}
                                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden"
                            >
                                {/* Header Section */}
                                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center p-6 gap-4">
                                    <div className="flex-1">
                                        <h2 className="text-2xl lg:text-3xl font-bold text-[#56B444] mb-2">
                                            {service.title}
                                        </h2>
                                        <p className="text-gray-600 text-sm lg:text-base leading-relaxed max-w-3xl">
                                            {service.details}
                                        </p>
                                        <p className="text-gray-500 text-xs lg:text-sm mt-2">
                                            <strong>Sector:</strong> {service.sector} | <strong>Location:</strong> {service.location} | <strong>Value:</strong> {service.value}
                                        </p>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-3 flex-shrink-0 items-center">
                                        <button
                                            onClick={() => handlePrevImage(index)}
                                            disabled={!canGoPrev}
                                            className={`w-10 h-10 rounded-full border-2 border-gray-800 flex items-center justify-center transition-all duration-300 transform hover:scale-110 active:scale-95 ${canGoPrev ? 'hover:bg-gray-100' : 'opacity-30 cursor-not-allowed'
                                                }`}
                                            aria-label="Previous images"
                                        >
                                            <ChevronLeft className="w-5 h-5 text-gray-800" />
                                        </button>

                                        <button
                                            onClick={() => handleNextImage(index)}
                                            disabled={!canGoNext}
                                            className={`w-10 h-10 rounded-full border-2 border-gray-800 flex items-center justify-center transition-all duration-300 transform hover:scale-110 active:scale-95 ${canGoNext ? 'hover:bg-gray-100' : 'opacity-30 cursor-not-allowed'
                                                }`}
                                            aria-label="Next images"
                                        >
                                            <ChevronRight className="w-5 h-5 text-gray-800" />
                                        </button>

                                        <button
                                            onClick={() => handleViewClick(service.title)}
                                            className="bg-[#189EFF] hover:bg-blue-600 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
                                        >
                                            Click To View
                                        </button>
                                    </div>
                                </div>

                                {/* Images Section - Always Shows 2 Images */}
                                <div className="p-6 pt-0">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {displayImages.map((image, imgIndex) => (
                                            <div
                                                key={imgIndex}
                                                className="group relative overflow-hidden  shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                                            >
                                                <div className="relative overflow-hidden">
                                                    <img
                                                        src={image.src}
                                                        alt={image.label}
                                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                    />

                                                    {/* Gradient Overlay */}
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                                                    {/* Label */}
                                                    <div className="absolute bottom-4 left-4 right-4">
                                                        <h4 className="text-center text-white text-xl font-bold">
                                                            {image.label}
                                                        </h4>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom Text Banner */}
                <div className="mt-16 text-center">
                    <h3 className="text-2xl lg:text-3xl font-bold leading-relaxed">
                        We Take Pride In Our Track Record Of{' '}
                        <span className="text-[#189EFF]">
                            Delivering End-to-End Renewable & Infrastructure Services With Excellence, reliability, and professionalism
                        </span>
                    </h3>
                </div>
            </div>
        </div>
    );
};

export default ServicesShowcase2;

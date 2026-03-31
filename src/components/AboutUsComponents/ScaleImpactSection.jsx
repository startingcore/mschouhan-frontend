import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ScaleImg from '../../assets/ScaleImg.jpg';
import ImgManohar from '../../assets/manohar singh.jpg';

const ScaleImpactSection = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    
    const testimonials = [
        {
            quote: "Exceptional experience with Hortex Solar! Their timely delivery and teamwork stood out, making them a rising force in the renewable energy industry.",
            name: "Oshish Singh Rawat",
            position: "MD, CHPL FTL Ltd",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
        },
        {
            quote: "Looking together of organisation's like Hortex Group which are specifically focused on decarbonising the planet helps deploy better technologies.",
            name: "Deepak Singhvi",
            position: "Care President, Greater India & CAC Economic Zones",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
        },
        {
            quote: "Hortex is a leading renewable company known for exceptional solar panel installation and after-sales services.",
            name: "Deepak Agarwal",
            position: "MD, Bhel Haridwar International Limited",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
        }
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    return (
        <div className="w-full bg-gray-50">
            <div className="w-full bg-[#E6F6FD] flex items-center justify-center py-12 px-4">
                <div className="text-center max-w-3xl">
                    {/* Upper text */}
                    <p className="text-[#56B444] text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-bold mb-4">
                        Our Purpose Statement
                    </p>

                    {/* Main heading */}
                    <h1 className="text-[#007FBE] text-3xl sm:text-4xl md:text-5xl font-bold leading-snug">
                        “Making Your Future Powerful <br className="hidden sm:block" />
                        by Building a Brighter Today”
                    </h1>
                </div>
            </div>
            {/* Hero Section with Solar Image */}
            <div className="relative w-full px-8  md:px-20">
                {/* Image Container */}
                <div className="relative h-64 sm:h-80 md:h-96 lg:h-[28rem] xl:h-[32rem] overflow-hidden">
                    <img
                        src={ScaleImg}
                        alt="Large scale solar farm"
                        className="w-full h-full object-cover"
                    />

                    {/* Custom gradient overlay */}
                    <div
                        className="absolute inset-0"
                        style={{
                            background: 'linear-gradient(270deg, rgba(33, 37, 41, 0) 0%, #212529 100%)'
                        }}
                    ></div>

                    {/* Content overlay */}
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-16">
                            <div className="max-w-xl">
                                <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 lg:mb-6 leading-tight">
                                    Our Scale of Impact
                                </h1>
                                <p className="text-white/90 text-sm sm:text-base lg:text-lg xl:text-xl leading-relaxed">
                                    A snapshot of the vast scale of our contributions to renewable energy and infrastructure development
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Section - Aligned with image width */}
                <div
                    className="w-full flex justify-between p-4 sm:p-5 lg:p-6 rounded-b-lg"
                    style={{ backgroundColor: '#56B444' }}
                >
                    <div className="w-full ">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8 xl:gap-10  text-white">
                            <div className='text-center'>
                                <div className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold mb-0.5 sm:mb-1">
                                    ₹ 160 Cr
                                </div>
                                <div className="text-xs  sm:text-sm lg:text-base opacity-90 leading-tight">
                                    Net Worth
                                </div>
                            </div>
                            <div className='text-center'>
                                <div className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold mb-0.5 sm:mb-1">
                                    200+
                                </div>
                                <div className="text-xs sm:text-sm lg:text-base opacity-90 leading-tight">
                                    Subcontractors & Contractors
                                </div>
                            </div>
                            <div className='text-center'>
                                <div className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold mb-0.5 sm:mb-1">
                                    2nd
                                </div>
                                <div className="text-xs sm:text-sm lg:text-base opacity-90 leading-tight">
                                    Biggest in Jaisalmer
                                </div>
                            </div>
                            <div className='text-center'>
                                <div className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold mb-0.5 sm:mb-1">
                                    75+
                                </div>
                                <div className="text-xs sm:text-sm lg:text-base opacity-90 leading-tight">
                                    Transit Mixers & 65+ Dumpers
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* About Us Section */}
            <div className="w-full bg-white py-12 px-6 mt-10">
                <div className="max-w-4xl mx-auto">
                    {/* Heading */}
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-1.5 h-8 bg-[#007FBE] rounded-full"></div>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#007FBE]">
                            ABOUT US :-
                        </h2>
                    </div>

                    {/* Paragraphs */}
                    <p className="text-gray-700 text-base leading-relaxed text-justify mb-4">
                        Founded in 2006, Manohar Singh and Company is a leader in the renewable energy sector, specializing in end-to-end projects focused on wind and solar energy. With over a decade of proven experience, we have solidified our reputation as the go-to partner for clients seeking exceptional construction services in renewable energy.
                    </p>

                    <p className="text-gray-700 text-base leading-relaxed text-justify mb-4">
                        At Manohar Singh and Company, we seamlessly blend project end-to-end expertise with an in-depth understanding of renewable energy systems. Our capabilities extend beyond renewable energy, encompassing substation construction, road work, module erection, cable erection, and tower foundations, etc, demonstrating our versatility and comprehensive skill set in project end-to-end services.
                    </p>

                    <p className="text-gray-700 text-base leading-relaxed text-justify mb-4">
                        We take pride in our track record of completing numerous projects, consistently earning accolades for our excellence, reliability, and professionalism. Our unwavering commitment to quality, safety, and sustainability is reflected in every project we undertake, ensuring we consistently exceed expectations.
                    </p>

                    <p className="text-gray-700 text-base leading-relaxed text-justify">
                        We are thrilled to announce our transformation from Manohar Singh and Company to MS Chouhan Infraventures Private Limited. Whether you aim to develop renewable project MS Chouhan Infraventures Private Limited is your trusted partner, ready to deliver top-notch end-to-end construction services.
                    </p>
                </div>
            </div>

            {/* About the Founder Section */}
            <div className="w-full bg-gray-50 py-12 px-6">
                <div className="max-w-4xl mx-auto">
                    {/* Heading */}
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-1.5 h-8 bg-[#007FBE] rounded-full"></div>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#007FBE]">
                            ABOUT THE FOUNDER
                        </h2>
                    </div>

                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        {/* Text Content */}
                        <div className="flex-1">
                            <p className="text-gray-700 text-base leading-relaxed text-justify">
                                A native from Village Jodha in the Jaisalmer district of Rajasthan, was born into a humble family. He started his company in 2006 and is widely acknowledged for his astute business acumen and gracious demeanor, both of which have earned him great esteem within his community. With a steadfast commitment to effecting substantial change through infrastructure development, Manohar Singh Chouhan embarked on his entrepreneurial path as a civil and road contractor. Despite the inherent challenges of initiating a business from scratch, he pressed onward with unwavering resolve. Over 19 years, driven by unwavering diligence and a profound enthusiasm for renewable energy, Manohar Singh Chouhan has emerged as a prominent figure in Jaisalmer, Rajasthan.
                            </p>
                        </div>

                        {/* Founder Photo */}
                        <div className="flex-shrink-0 flex flex-col items-center">
                            <div className="w-48 h-56 border-2 border-[#007FBE] overflow-hidden bg-gray-200">
                                <img
                                    src={ImgManohar}
                                    alt="Manohar Singh Chouhan"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="mt-3 text-center">
                                <p className="font-bold text-[#007FBE] uppercase text-sm tracking-wide">MANOHAR SINGH CHOUHAN</p>
                                <p className="text-gray-600 text-sm">(MANAGING DIRECTOR)</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default ScaleImpactSection;
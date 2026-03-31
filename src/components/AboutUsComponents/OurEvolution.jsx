import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import HeroImg from '../../assets/HomeImg2.jpg';
import ServiceImg1 from '../../assets/WindFoundation.jpg';
import ServiceImg2 from '../../assets/ServicesImg2.jpg';
import ServiceImg3 from '../../assets/SubstationProject.jpg';
import ShopwareLogo from '../../assets/ShopwareLogo.png';
import ShopifyLogo from '../../assets/ShopifyLogo.png';
import AdobeLogo from '../../assets/AdobeLogo.png';
import MagnetoLogo from '../../assets/MagnetoLogo.png';
import OdooLogo from '../../assets/OdooLogo.png';
import SaleForceLogo from '../../assets/SaleForceLogo.png';

const OurEvolution = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const timelineData = [
        {
            year: "2006",
            title: "Foundation & Vision",
            description: "Founded Manohar Singh and Company with a vision to transform infrastructure and energy sectors across India.",
            image: ServiceImg1
        },
        {
            year: "2014-2016",
            title: "Scaling Wind Energy",
            description: "Expanded focus to 2 MW and 2.1 MW WTG Tower RCC Foundation and Civil Works under clients like INOX Wind and Suzlon, completing 48 KM of gravel road work.",
            image: ServiceImg2
        },
        {
            year: "2017-2020",
            title: "High-Voltage Infrastructure",
            description: "Developed major high-voltage infrastructure projects, including substations and control rooms for clients like Adani, PGCIL, and HRRL.",
            image: HeroImg
        },
        {
            year: "2021-Present",
            title: "MS Chouhan Infraventures Era",
            description: "Transformed into MS Chouhan Infraventures Private Limited, delivering top-notch end-to-end EPC solutions in renewable energy.",
            image: ServiceImg3
        }
    ];

    const logos = [
        { src: SaleForceLogo, alt: "Salesforce" },
        { src: OdooLogo, alt: "Odoo" },
        { src: MagnetoLogo, alt: "Magento" },
        { src: AdobeLogo, alt: "Adobe" },
        { src: ShopifyLogo, alt: "Shopify" },
        { src: ShopwareLogo, alt: "Shopware" }
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % timelineData.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + timelineData.length) % timelineData.length);
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    const getVisibleSlides = () => {
        const slides = [];
        for (let i = 0; i < 3; i++) {
            const index = (currentSlide + i) % timelineData.length;
            slides.push({ ...timelineData[index], originalIndex: index });
        }
        return slides;
    };

    const handleExplore = (year, title) => {
        alert(`Exploring ${title} (${year})`);
    };

    return (
        <div id="our-evolution" className="min-h-screen bg-white py-12 px-8">
            {/* Header Section */}
            <div className="max-w-7xl mx-auto mb-8">
                <div className="flex items-start justify-between">
                    <div>
                        <h1 className="text-3xl md:text-5xl font-bold text-[#56B444] mb-2">
                            Our Evolution
                        </h1>
                        <p className="text-gray-700 text-lg">
                            From Manohar Singh and Company to MSC Infraventures
                        </p>
                    </div>
                    <div className="flex gap-3 mt-2">
                        <button
                            onClick={prevSlide}
                            className="w-8 h-8 md:w-12 md:h-12 rounded-full border-2 border-gray-800 flex items-center justify-center hover:bg-gray-100 transition-colors"
                            aria-label="Previous slide"
                        >
                            <ChevronLeft className="w-6 h-6 text-gray-800" />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="w-8 h-8 md:w-12 md:h-12 rounded-full border-2 border-gray-800 flex items-center justify-center hover:bg-gray-100 transition-colors"
                            aria-label="Next slide"
                        >
                            <ChevronRight className="w-6 h-6 text-gray-800" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile: Single Year Display */}
            <div className="sm:hidden max-w-7xl mx-auto mb-8">
                <div className="flex justify-center">
                    <div className="inline-block px-6 py-3 bg-[#56B444] text-white text-xl font-bold rounded-md">
                        {timelineData[currentSlide].year}
                    </div>
                </div>
            </div>

            {/* Desktop: Horizontal Timeline with Year Badges */}
            <div className="hidden sm:block max-w-7xl mx-auto mb-8">
                <div className="relative flex items-center justify-between">
                    <div className="absolute top-1/2 w-full h-0.5 bg-slate-200 transform -translate-y-1/2"></div>
                    {timelineData.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`relative z-10 inline-block px-6 py-3 text-center text-white text-xl font-bold transition-all duration-300 ${currentSlide === index ? 'bg-[#56B444] scale-110' : 'bg-gray-400 scale-100'
                                }`}
                            aria-label={`Go to ${item.year}`}
                        >
                            {item.year}
                        </button>
                    ))}
                </div>
            </div>

            {/* Timeline Cards */}
            <div className="max-w-7xl mx-auto mb-12 block md:hidden">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {timelineData.map((item, index) => (
                        <div
                            key={index}
                            className={`relative group transition-transform duration-500 ${index === currentSlide ? 'block' : 'hidden sm:block'
                                } ${index === currentSlide ? 'scale-100 sm:scale-110 shadow-2xl z-10' : 'scale-100 shadow-lg'}`}
                        >
                            {/* Card */}
                            <div className="relative h-96 sm:h-96 overflow-hidden ">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className={`w-full h-full object-cover transition-transform duration-500 ${index === currentSlide ? 'scale-105' : 'scale-100'
                                        }`}
                                />
                                {/* Base Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                                {/* Title - Always visible */}
                                <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6 text-white pointer-events-none">
                                    <h3 className="text-xl sm:text-2xl font-bold mb-3">{item.title}</h3>
                                </div>
                                {/* Hover Content - Slides up */}
                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/90 to-transparent p-4 sm:p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                                    <div className="pt-8 sm:pt-12">
                                        <p className="text-xs sm:text-sm mb-4 leading-relaxed">{item.description}</p>
                                        <button
                                            onClick={() => handleExplore(item.year, item.title)}
                                            className="bg-[#189EFF] hover:bg-blue-600 text-white px-6 sm:px-8 py-2 rounded-full font-semibold transition-colors pointer-events-auto"
                                        >
                                            Explore
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="max-w-7xl mx-auto mb-12 hidden md:block">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {(window.innerWidth < 640 ? [timelineData[currentSlide]] : getVisibleSlides()).map((item, index) => {
                        const isActive = item.originalIndex === currentSlide; // is this the selected year?
                        const isMiddle = index === 1; // middle column of grid (desktop only)

                        return (
                            <div
                                key={`${item.originalIndex}-${index}`}
                                className={`relative group transition-transform duration-500 ${isActive && (window.innerWidth >= 640 ? isMiddle : true)
                                    ? "scale-110 shadow-2xl z-10"
                                    : "scale-100 shadow-lg"
                                    }`}
                            >
                                {/* Card */}
                                <div className="relative h-125 overflow-hidden ">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className={`w-full h-full object-cover transition-transform duration-500 ${isActive && (window.innerWidth >= 640 ? isMiddle : true) ? "scale-105" : "scale-100"
                                            }`}
                                    />

                                    {/* Base Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                                    {/* Title - Always visible */}
                                    <div className="absolute inset-0 flex flex-col justify-end p-6 text-white pointer-events-none">
                                        <h3 className="text-2xl font-bold mb-3 transform transition-transform duration-500 group-hover:-translate-y-35">
                                            {item.title}
                                        </h3>
                                    </div>


                                    {/* Hover Content - Slides up */}
                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t  p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                                        <div className="pt-12">
                                            <p className="text-sm mb-4 leading-relaxed">{item.description}</p>
                                            <button
                                                onClick={() => handleExplore(item.year, item.title)}
                                                className="bg-[#189EFF] hover:bg-blue-600 text-white px-8 py-2 rounded-full font-semibold transition-colors pointer-events-auto"
                                            >
                                                Explore
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Partner Logos - Scrolling Animation */}
            <div className="bg-white shadow-lg p-6">
                <div className="overflow-hidden">
                    <div className="flex animate-scroll space-x-12 lg:space-x-16">
                        {[...logos, ...logos, ...logos].map((logo, index) => (
                            <div
                                key={index}
                                className="flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity duration-300"
                            >
                                <img
                                    src={logo.src}
                                    alt={logo.alt}
                                    className="h-12 lg:h-16 object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes scroll {
                    0% {
                        transform: translateX(0);
                    }
                    100% {
                        transform: translateX(-33.333%);
                    }
                }
                .animate-scroll {
                    animation: scroll 25s linear infinite;
                }
                .animate-scroll:hover {
                    animation-play-state: paused;
                }
                @media (max-width: 640px) {
                    .grid-cols-3 {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </div>
    );
};

export default OurEvolution;

// import React, { useState } from 'react';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

// const OurEvolution = () => {
//     const [currentSlide, setCurrentSlide] = useState(0);

//     const timelineData = [
//         {
//             year: "2006",
//             title: "Foundation & Vision",
//             description: "Started our journey with a vision to transform infrastructure and energy sectors across India.",
//             image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&h=600&fit=crop"
//         },
//         {
//             year: "2014-2015",
//             title: "Scaling Wind Energy",
//             description: "Expanded focus to 2 MW and 2.1 MW WTG Tower RCC Foundation and Civil Works under clients like INOX Wind and Suzlon, completing 48 KM of gravel road work.",
//             image: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=800&h=600&fit=crop"
//         },
//         {
//             year: "2018-2020",
//             title: "High-Voltage Infrastructure",
//             description: "Developed high-voltage infrastructure projects, bringing power to communities and industries nationwide.",
//             image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=600&fit=crop"
//         },
//         {
//             year: "2021-2023",
//             title: "MSC Infraventures Era",
//             description: "Rebranded as MSC Infraventures, expanding our portfolio with innovative infrastructure solutions.",
//             image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=600&fit=crop"
//         }
//     ];

//     const logos = [
//         { name: "Salesforce", color: "#00A1E0" },
//         { name: "Odoo", color: "#714B67" },
//         { name: "Magento", color: "#F26322" },
//         { name: "Adobe", color: "#FF0000" },
//         { name: "Shopify", color: "#96BF48" },
//         { name: "Shopware", color: "#189EFF" }
//     ];

//     const nextSlide = () => {
//         setCurrentSlide((prev) => (prev + 1) % timelineData.length);
//     };

//     const prevSlide = () => {
//         setCurrentSlide((prev) => (prev - 1 + timelineData.length) % timelineData.length);
//     };

//     const goToSlide = (index) => {
//         setCurrentSlide(index);
//     };

//     const handleExplore = (year, title) => {
//         alert(`Exploring ${title} (${year})`);
//     };

//     return (
//         <div id="our-evolution" className="min-h-screen bg-white py-12 px-8">
//             {/* Header Section */}
//             <div className="max-w-7xl mx-auto mb-8">
//                 <div className="flex items-start justify-between">
//                     <div>
//                         <h1 className="text-3xl md:text-5xl font-bold text-[#56B444] mb-2">
//                             Our Evolution
//                         </h1>
//                         <p className="text-gray-700 text-lg">
//                             From Manohar Singh and Company to MSC Infraventures
//                         </p>
//                     </div>
//                     <div className="flex gap-3 mt-2">
//                         <button
//                             onClick={prevSlide}
//                             className="w-8 h-8 md:w-12 md:h-12 rounded-full border-2 border-gray-800 flex items-center justify-center hover:bg-gray-100 transition-colors"
//                             aria-label="Previous slide"
//                         >
//                             <ChevronLeft className="w-6 h-6 text-gray-800" />
//                         </button>
//                         <button
//                             onClick={nextSlide}
//                             className="w-8 h-8 md:w-12 md:h-12 rounded-full border-2 border-gray-800 flex items-center justify-center hover:bg-gray-100 transition-colors"
//                             aria-label="Next slide"
//                         >
//                             <ChevronRight className="w-6 h-6 text-gray-800" />
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             {/* Mobile: Single Year Display */}
//             <div className="md:hidden max-w-7xl mx-auto mb-8">
//                 <div className="flex justify-center">
//                     <div className="inline-block px-6 py-3 bg-[#56B444] text-white text-xl font-bold rounded-md">
//                         {timelineData[currentSlide].year}
//                     </div>
//                 </div>
//             </div>

//             {/* Desktop: Horizontal Timeline with Year Badges */}
//             <div className="hidden md:block max-w-7xl mx-auto mb-12">
//                 <div className="relative flex items-center justify-between">
//                     <div className="absolute top-1/2 w-full h-0.5 bg-gray-200 transform -translate-y-1/2"></div>
//                     {timelineData.map((item, index) => (
//                         <button
//                             key={index}
//                             onClick={() => goToSlide(index)}
//                             className={`relative z-10 inline-block px-6 py-3 text-center text-white text-lg font-bold transition-all duration-300 rounded-md ${currentSlide === index
//                                     ? 'bg-[#56B444] scale-110 shadow-lg'
//                                     : 'bg-gray-400 scale-100 hover:bg-gray-500'
//                                 }`}
//                             aria-label={`Go to ${item.year}`}
//                         >
//                             {item.year}
//                         </button>
//                     ))}
//                 </div>
//             </div>

//             {/* Mobile: Single Card Display */}
//             <div className="md:hidden max-w-7xl mx-auto mb-12">
//                 <div className="relative group">
//                     <div className="relative h-96 overflow-hidden rounded-lg">
//                         <img
//                             src={timelineData[currentSlide].image}
//                             alt={timelineData[currentSlide].title}
//                             className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//                         />
//                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
//                         <div className="absolute inset-0 flex flex-col justify-end p-6 text-white pointer-events-none">
//                             <h3 className="text-2xl font-bold mb-3">{timelineData[currentSlide].title}</h3>
//                         </div>
//                         <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/90 to-transparent p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
//                             <div className="pt-12">
//                                 <p className="text-sm mb-4 leading-relaxed">{timelineData[currentSlide].description}</p>
//                                 <button
//                                     onClick={() => handleExplore(timelineData[currentSlide].year, timelineData[currentSlide].title)}
//                                     className="bg-[#189EFF] hover:bg-blue-600 text-white px-8 py-2 rounded-full font-semibold transition-colors pointer-events-auto"
//                                 >
//                                     Explore
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Desktop: Grid of Cards */}
//             <div className="hidden md:block max-w-7xl mx-auto mb-12">
//                 <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
//                     {timelineData.map((item, index) => (
//                         <div
//                             key={index}
//                             className={`relative group transition-all duration-500 cursor-pointer ${index === currentSlide
//                                     ? 'scale-105 shadow-2xl z-10'
//                                     : 'scale-100 shadow-lg hover:scale-102'
//                                 }`}
//                             onClick={() => goToSlide(index)}
//                         >
//                             <div className="relative h-80 overflow-hidden rounded-lg">
//                                 <img
//                                     src={item.image}
//                                     alt={item.title}
//                                     className={`w-full h-full object-cover transition-transform duration-500 ${index === currentSlide ? 'scale-105' : 'scale-100 group-hover:scale-105'
//                                         }`}
//                                 />
//                                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
//                                 <div className="absolute inset-0 flex flex-col justify-end p-4 text-white pointer-events-none">
//                                     <h3 className="text-lg font-bold mb-2 transition-transform duration-500 group-hover:-translate-y-20">
//                                         {item.title}
//                                     </h3>
//                                 </div>
//                                 <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/90 to-transparent p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
//                                     <div className="pt-8">
//                                         <p className="text-xs mb-3 leading-relaxed">{item.description}</p>
//                                         <button
//                                             onClick={(e) => {
//                                                 e.stopPropagation();
//                                                 handleExplore(item.year, item.title);
//                                             }}
//                                             className="bg-[#189EFF] hover:bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-semibold transition-colors pointer-events-auto"
//                                         >
//                                             Explore
//                                         </button>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>

//             {/* Partner Logos - Scrolling Animation */}
//             <div className="bg-white shadow-lg p-6 rounded-lg">
//                 <div className="overflow-hidden">
//                     <div className="flex animate-scroll space-x-12 lg:space-x-16">
//                         {[...logos, ...logos, ...logos].map((logo, index) => (
//                             <div
//                                 key={index}
//                                 className="flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity duration-300"
//                             >
//                                 <div className="h-12 lg:h-16 w-32 flex items-center justify-center rounded-lg" style={{ backgroundColor: logo.color + '20' }}>
//                                     <span className="font-bold text-sm lg:text-base" style={{ color: logo.color }}>{logo.name}</span>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </div>

//             <style jsx>{`
//                 @keyframes scroll {
//                     0% {
//                         transform: translateX(0);
//                     }
//                     100% {
//                         transform: translateX(-33.333%);
//                     }
//                 }
//                 .animate-scroll {
//                     animation: scroll 25s linear infinite;
//                 }
//                 .animate-scroll:hover {
//                     animation-play-state: paused;
//                 }
//             `}</style>
//         </div>
//     );
// };

// export default OurEvolution;
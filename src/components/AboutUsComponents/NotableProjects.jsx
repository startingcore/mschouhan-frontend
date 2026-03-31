// import React, { useState } from 'react';
// import { ChevronLeft, ChevronRight } from 'lucide-react';
// import ServiceImg1 from '../../assets/WindFoundation.jpg';
// import ServiceImg2 from '../../assets/ServicesImg2.jpg';
// import ServiceImg3 from '../../assets/SubstationProject.jpg';
// import ShopwareLogo from '../../assets/ShopwareLogo.png';
// import ShopifyLogo from '../../assets/ShopifyLogo.png';
// import AdobeLogo from '../../assets/AdobeLogo.png';
// import MagnetoLogo from '../../assets/MagnetoLogo.png';
// import OdooLogo from '../../assets/OdooLogo.png';
// import SaleForceLogo from '../../assets/SaleForceLogo.png';

// const NotableProjects = () => {
//     const [currentIndex, setCurrentIndex] = useState(0);
//     const [hoveredCard, setHoveredCard] = useState(null);
    

//      const services = [
//             {
//                 title: "Solar EPC Solutions",
//                 image: ServiceImg1,
//                 alt: "Solar panels in natural landscape"
//             },
//             {
//                 title: "Windmills EPC Solutions",
//                 image: ServiceImg2,
//                 alt: "Wind turbines in mountainous landscape at sunset"
//             },
//             {
//                 title: "Substations & Civils",
//                 image: ServiceImg3,
//                 alt: "Modern wind turbines in green field"
//             }
//         ];

//     const projects = [
//         {
//             title: "Wind Foundations, Gujarat",
//             image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=600&fit=crop",
//             alt: "Wind foundation construction in Gujarat",
//             hasButton: true
//         },
//         {
//             title: "EPC & Civil Works, Rajasthan",
//             image: "https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800&h=600&fit=crop",
//             alt: "EPC and Civil Works project in Rajasthan",
//             hasButton: true
//         },
//         {
//             title: "Substation Project",
//             image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=600&fit=crop",
//             alt: "Substation infrastructure project",
//             hasButton: true
//         },
//         {
//             title: "Solar EPC Solutions",
//             image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=600&fit=crop",
//             alt: "Substation infrastructure project",
//             hasButton: true
//         }
//     ];

//     const logos = [
//                 { src: SaleForceLogo, alt: "Salesforce" },
//                 { src: OdooLogo, alt: "Odoo" },
//                 { src: MagnetoLogo, alt: "Magento" },
//                 { src: AdobeLogo, alt: "Adobe" },
//                 { src: ShopifyLogo, alt: "Shopify" },
//                 { src: ShopwareLogo, alt: "Shopware" }
//             ];

//     const nextSlide = () => {
//         setCurrentIndex((prev) => (prev + 1) % projects.length);
//     };

//     const prevSlide = () => {
//         setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
//     };

//     const getVisibleProjects = () => {
//         const visible = [];
//         for (let i = 0; i < 3; i++) {
//             const index = (currentIndex + i) % projects.length;
//             visible.push(projects[index]);
//         }
//         return visible;
//     };

//     const handleCaseStudy = (projectTitle) => {
//         console.log(`Opening case study for: ${projectTitle}`);
//         // Add your navigation logic here
//     };

//     return (
//         <div className="min-h-screen bg-white py-12 px-4">
//             {/* Header Section */}
//             <div className="max-w-7xl mx-auto mb-10">
//                 <div className="flex flex-col lg:flex-row justify-between items-start lg:items-start">
//                     <div className="mb-6 lg:mb-0 max-w-2xl">
//                         <h1 className="text-3xl lg:text-4xl font-bold text-[#56B444] mb-3 leading-tight">
//                             Explore Some Of Our Notable Projects
//                         </h1>
//                         <p className="text-gray-700 text-base lg:text-lg leading-relaxed">
//                             Delivering large-scale, complex infrastructure projects for India's energy leaders since 2006.
//                         </p>
//                     </div>

//                     {/* Navigation Buttons */}
//                     <div className="flex gap-3 lg:mt-2">
//                         <button
//                             onClick={prevSlide}
//                             className="w-12 h-12 rounded-full border-2 border-gray-800 flex items-center justify-center hover:bg-gray-100 transition-all duration-300 transform hover:scale-110 active:scale-95"
//                             aria-label="Previous projects"
//                         >
//                             <ChevronLeft className="w-6 h-6 text-gray-800" />
//                         </button>
//                         <button
//                             onClick={nextSlide}
//                             className="w-12 h-12 rounded-full border-2 border-gray-800 flex items-center justify-center hover:bg-gray-100 transition-all duration-300 transform hover:scale-110 active:scale-95"
//                             aria-label="Next projects"
//                         >
//                             <ChevronRight className="w-6 h-6 text-gray-800" />
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             {/* Projects Cards */}
//             <div className="max-w-7xl mx-auto justify-items-center grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
//                 {services.map((service, index) => (
//                     <div
//                         key={index}
//                         className="group  overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
//                         onMouseEnter={() => setHoveredCard(index)}
//                         onMouseLeave={() => setHoveredCard(null)}
//                     >
//                         <div className="relative h-110 overflow-hidden">
//                             <img
//                                 src={service.image}
//                                 alt={service.alt}
//                                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                             />

//                             {/* Dark Overlay */}
//                             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

//                             {/* Title & Button */}
//                             <div className="absolute bottom-0 left-0 right-0 p-6 text-white text-center">
//                                 <h3 className="text-xl lg:text-2xl font-bold mb-2">
//                                     {service.title}
//                                 </h3>

//                                 {/* Button only on hover */}
//                                 <div
//                                     className={`transition-all duration-500 ${hoveredCard === index
//                                         ? 'opacity-100 translate-y-0 max-h-20'
//                                         : 'opacity-0 translate-y-4 max-h-0'
//                                         }`}
//                                 >
//                                     <button
//                                         onClick={() => handleCaseStudy(service.title)}
//                                         className="bg-[#189EFF] hover:bg-blue-600 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95"
//                                     >
//                                         View Case Study
//                                     </button>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>

//             {/* Partner Logos - Scrolling Animation */}
//             <div className="bg-white shadow-lg p-6">
//                 <div className="overflow-hidden">
//                     <div className="flex animate-scroll space-x-12 lg:space-x-16">
//                         {[...logos, ...logos].map((logo, index) => (
//                             <div
//                                 key={index}
//                                 className="flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity duration-300"
//                             >
//                                 <img
//                                     src={logo.src}
//                                     alt={logo.alt}
//                                     className="h-12 lg:h-16 object-contain"
//                                 />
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
//                     animation: scroll 30s linear infinite;
//                 }
//                 .animate-scroll:hover {
//                     animation-play-state: paused;
//                 }
//             `}</style>
//         </div>
//     );
// };

// export default NotableProjects;

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ServiceImg1 from '../../assets/WindFoundation.jpg';
import ServiceImg2 from '../../assets/ServicesImg2.jpg';
import ServiceImg3 from '../../assets/SubstationProject.jpg';
import ShopwareLogo from '../../assets/ShopwareLogo.png';
import ShopifyLogo from '../../assets/ShopifyLogo.png';
import AdobeLogo from '../../assets/AdobeLogo.png';
import MagnetoLogo from '../../assets/MagnetoLogo.png';
import OdooLogo from '../../assets/OdooLogo.png';
import SaleForceLogo from '../../assets/SaleForceLogo.png';

const NotableProjects = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [hoveredCard, setHoveredCard] = useState(null);

    const services = [
        {
            title: "O2 Power - Jaisalmer",
            image: ServiceImg1,
            alt: "O2 Power Project"
        },
        {
            title: "Renew Power - Rajasthan",
            image: ServiceImg2,
            alt: "Renew Power Project"
        },
        {
            title: "Adani Green - Khavda",
            image: ServiceImg3,
            alt: "Adani Green Project"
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
        setCurrentIndex((prev) => (prev + 1) % services.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + services.length) % services.length);
    };

    const handleCaseStudy = (projectTitle) => {
        console.log(`Opening case study for: ${projectTitle}`);
        // Add your navigation logic here
    };

    return (
        <div className="min-h-screen bg-white py-8 px-4 sm:px-6 lg:px-8">
            {/* Header Section */}
            <div className="max-w-7xl mx-auto mb-10">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div className="mb-6 sm:mb-0 max-w-2xl">
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#56B444] mb-3 leading-tight">
                            Explore Some Of Our Notable Projects
                        </h1>
                        <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                            Delivering large-scale, complex infrastructure projects for India's energy leaders since 2006.
                        </p>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex gap-3 self-end sm:self-start">
                        <button
                            onClick={prevSlide}
                            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-gray-800 flex items-center justify-center hover:bg-gray-100 transition-all duration-300 transform hover:scale-110 active:scale-95"
                            aria-label="Previous projects"
                        >
                            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800" />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-gray-800 flex items-center justify-center hover:bg-gray-100 transition-all duration-300 transform hover:scale-110 active:scale-95"
                            aria-label="Next projects"
                        >
                            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Projects Cards */}
            <div className="max-w-7xl mx-auto justify-items-center grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {services.map((service, index) => (
                    <div
                        key={index}
                        className={`group overflow-hidden  shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${index === currentIndex ? 'block' : 'hidden sm:block'
                            } ${index === currentIndex ? 'sm:scale-110 z-10' : 'scale-100'}`}
                        onMouseEnter={() => setHoveredCard(index)}
                        onMouseLeave={() => setHoveredCard(null)}
                    >
                        <div className="relative h-80 sm:h-96 overflow-hidden">
                            <img
                                src={service.image}
                                alt={service.alt}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Dark Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                            {/* Title & Button */}
                            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white text-center">
                                <h3 className="text-xl sm:text-2xl font-bold mb-2">
                                    {service.title}
                                </h3>

                                {/* Button only on hover */}
                                <div
                                    className={`transition-all duration-500 ${hoveredCard === index
                                            ? 'opacity-100 translate-y-0 max-h-20'
                                            : 'opacity-0 translate-y-4 max-h-0'
                                        }`}
                                >
                                    <button
                                        onClick={() => handleCaseStudy(service.title)}
                                        className="bg-[#189EFF] hover:bg-blue-600 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95"
                                    >
                                        View Case Study
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Partner Logos - Scrolling Animation */}
            <div className="bg-white shadow-lg p-6">
                <div className="overflow-hidden">
                    <div className="flex animate-scroll space-x-8 sm:space-x-12 lg:space-x-16">
                        {[...logos, ...logos].map((logo, index) => (
                            <div
                                key={index}
                                className="flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity duration-300"
                            >
                                <img
                                    src={logo.src}
                                    alt={logo.alt}
                                    className="h-10 sm:h-12 lg:h-16 object-contain"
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
                    animation: scroll 30s linear infinite;
                }
                .animate-scroll:hover {
                    animation-play-state: paused;
                }
                @media (max-width: 640px) {
                    .grid-cols-2, .grid-cols-3 {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </div>
    );
};

export default NotableProjects;
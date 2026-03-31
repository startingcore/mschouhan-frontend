// // import React, { useState } from 'react';
// // import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
// // import { useNavigate } from 'react-router-dom';

// // const ServicesShowcase = () => {
// //     const [expandedService, setExpandedService] = useState(null);
// //     const navigate = useNavigate();

// //     const handleViewClick = (serviceTitle) => {
// //         navigate(`/services?title=${encodeURIComponent(serviceTitle)}`);
// //     };

// //     const sharedImages = [
// //         {
// //             src: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=600&fit=crop",
// //             label: "Solar EPC Solutions",
// //         },
// //         {
// //             src: "https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800&h=600&fit=crop",
// //             label: "Substations & Civil",
// //         },
// //     ];

// //     const services = [
// //         {
// //             title: "Adani Green Energy Ltd. - Wind Infrastructure",
// //             description:
// //                 "This project involves crucial civil work for the client's wind farm, including Wind Foundation construction, PSS (Power Supply System), RMC Supply, and Piling Civil Work for a large-scale project.",
// //             images: sharedImages,
// //         },
// //         {
// //             title: "Adani Green Energy Ltd. - 500 MW EPC",
// //             description:
// //                 "MSC was awarded the 500 MW EPC Project for Adani Green Energy in Rajasthan, encompassing a comprehensive scope of work for project execution.",
// //             images: sharedImages,
// //         },
// //         {
// //             title: "Renew Power - Civil Works Package",
// //             description:
// //                 "A significant civil package including 15000 CUM RMC Supply, Piling, Road construction, and Boundary Wall Work for Renew Power's infrastructure needs.",
// //             images: sharedImages,
// //         },
// //         {
// //             title: "PGCIL - Substation Extension",
// //             description:
// //                 "This specialized project involved the 765 KVA Switchyard for Substation Extension Packages (S02) in Fatehghar and Bhadla, demonstrating high-voltage experience.",
// //             images: sharedImages,
// //         },
// //         {
// //             title: "O2 Power - Infrastructure",
// //             description:
// //                 "Construction and infrastructure support including Piling, Road construction, and Boundary Wall Work for the O2 Power project.",
// //             images: sharedImages,
// //         },
// //         {
// //             title: "HRRL - Raw Water Reservoir",
// //             description:
// //                 "This non-power infrastructure project involved the Construction of a Raw Reservoir at Nachana, showcasing core civil and road contracting roots.",
// //             images: sharedImages,
// //         },
// //         {
// //             title: "NTPC - Solar Piling",
// //             description:
// //                 "Execution of a 150MW Solar Project scope that included Piling Work, Area Leveling, and Road Work for the central government utility.",
// //             images: sharedImages,
// //         },
// //         {
// //             title: "Renew Power - Land Aggregation",
// //             description:
// //                 "Successful execution of the Lease and Liaisoning work, securing a large parcel of 1200 acres for Renew Power's upcoming 500MW project.",
// //             images: sharedImages,
// //         },
// //         {
// //             title: "Adani Green Energy - Land Acquisition",
// //             description:
// //                 "Critical Lease and Liaisoning services provided to Adani Green Energy for their 500MW project, covering an area of 800 acres.",
// //             images: sharedImages,
// //         },
// //         {
// //             title: "ACME Solar - Land Acquisition",
// //             description:
// //                 "Securing a significant 800-acre site through Lease and Liaisoning to support ACME Solar's massive 1200MW development project.",
// //             images: sharedImages,
// //         },
// //         {
// //             title: "O2 Power - Land Aggregation",
// //             description:
// //                 "Provision of Lease and Liaisoning expertise to O2 Power, acquiring a substantial area of 1600 acres for the 450MW development.",
// //             images: sharedImages,
// //         },
// //     ];


// //     const handleExpand = (index) => {
// //         setExpandedService(expandedService === index ? null : index);
// //     };

    

// //     return (
// //         <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-16 px-4">
// //             <div className="max-w-7xl mx-auto">
// //                 {/* Services List */}
// //                 <div className="space-y-8">
// //                     {services.map((service, index) => (
// //                         <div
// //                             key={index}
// //                             className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden"
// //                         >
// //                             {/* Header Section */}
// //                             <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center p-6 gap-4">
// //                                 <div className="flex-1">
// //                                     <h2 className="text-2xl lg:text-3xl font-bold text-[#56B444] mb-2">
// //                                         {service.title}
// //                                     </h2>
// //                                     <p className="text-gray-600 text-sm lg:text-base leading-relaxed max-w-3xl">
// //                                         {service.description}
// //                                     </p>
// //                                 </div>

// //                                 {/* Action Buttons */}
// //                                 <div className="flex gap-3 flex-shrink-0">
// //                                     <button
// //                                         onClick={() => handleExpand(index)}
// //                                         className="w-10 h-10 rounded-full border-2 border-gray-800 flex items-center justify-center hover:bg-gray-100 transition-all duration-300 transform hover:scale-110 active:scale-95"
// //                                         aria-label="Expand"
// //                                     >
// //                                         <Maximize2 className="w-5 h-5 text-gray-800" />
// //                                     </button>
                                    
// //                                     <button
// //                                         onClick={() => handleViewClick(service.title)}
// //                                         className="bg-[#189EFF] hover:bg-blue-600 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
// //                                     >
// //                                         Click To View
// //                                     </button>
// //                                 </div>
// //                             </div>

// //                             {/* Expandable Images Section */}
// //                             <div
// //                                 className={`transition-all duration-700 ease-in-out overflow-hidden ${expandedService === index ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
// //                                     }`}
// //                             >
// //                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 pt-0">
// //                                     {service.images.map((image, imgIndex) => (
// //                                         <div
// //                                             key={imgIndex}
// //                                             className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
// //                                         >
// //                                             <div className="relative h-64 overflow-hidden">
// //                                                 <img
// //                                                     src={image.src}
// //                                                     alt={image.label}
// //                                                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
// //                                                 />

// //                                                 {/* Gradient Overlay */}
// //                                                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

// //                                                 {/* Label */}
// //                                                 <div className="absolute bottom-4 left-4 right-4">
// //                                                     <h4 className="text-white text-xl font-bold">
// //                                                         {image.label}
// //                                                     </h4>
// //                                                 </div>
// //                                             </div>
// //                                         </div>
// //                                     ))}
// //                                 </div>
// //                             </div>
// //                         </div>
// //                     ))}
// //                 </div>

// //                 {/* Bottom Text Banner */}
// //                 <div className="mt-16 text-center">
// //                     <h3 className="text-2xl lg:text-3xl font-bold leading-relaxed">
// //                         We Take Pride In Our Track Record Of{' '}
// //                         <span className="text-[#189EFF]">
// //                             Completing Numerous Projects, Consistently Earning Accolades For Our Excellence,
// //                         </span>
// //                     </h3>
// //                 </div>
// //             </div>
// //         </div>
// //     );
// // };

// // export default ServicesShowcase;
// import React, { useState } from 'react';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

// const ServicesShowcase = () => {
//     const [currentImageIndex, setCurrentImageIndex] = useState({});

//     const handleViewClick = (serviceTitle) => {
//         alert(`Navigating to: ${serviceTitle}`);
//     };

//     const sharedImages = [
//         {
//             src: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=600&fit=crop",
//             label: "Solar EPC Solutions",
//         },
//         {
//             src: "https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800&h=600&fit=crop",
//             label: "Substations & Civil",
//         },
//     ];

//     const services = [
//         {
//             title: "Adani Green Energy Ltd. - Wind Infrastructure",
//             description:
//                 "This project involves crucial civil work for the client's wind farm, including Wind Foundation construction, PSS (Power Supply System), RMC Supply, and Piling Civil Work for a large-scale project.",
//             images: sharedImages,
//         },
//         {
//             title: "Adani Green Energy Ltd. - 500 MW EPC",
//             description:
//                 "MSC was awarded the 500 MW EPC Project for Adani Green Energy in Rajasthan, encompassing a comprehensive scope of work for project execution.",
//             images: sharedImages,
//         },
//         {
//             title: "Renew Power - Civil Works Package",
//             description:
//                 "A significant civil package including 15000 CUM RMC Supply, Piling, Road construction, and Boundary Wall Work for Renew Power's infrastructure needs.",
//             images: sharedImages,
//         },
//         {
//             title: "PGCIL - Substation Extension",
//             description:
//                 "This specialized project involved the 765 KVA Switchyard for Substation Extension Packages (S02) in Fatehghar and Bhadla, demonstrating high-voltage experience.",
//             images: sharedImages,
//         },
//         {
//             title: "O2 Power - Infrastructure",
//             description:
//                 "Construction and infrastructure support including Piling, Road construction, and Boundary Wall Work for the O2 Power project.",
//             images: sharedImages,
//         },
//         {
//             title: "HRRL - Raw Water Reservoir",
//             description:
//                 "This non-power infrastructure project involved the Construction of a Raw Reservoir at Nachana, showcasing core civil and road contracting roots.",
//             images: sharedImages,
//         },
//         {
//             title: "NTPC - Solar Piling",
//             description:
//                 "Execution of a 150MW Solar Project scope that included Piling Work, Area Leveling, and Road Work for the central government utility.",
//             images: sharedImages,
//         },
//         {
//             title: "Renew Power - Land Aggregation",
//             description:
//                 "Successful execution of the Lease and Liaisoning work, securing a large parcel of 1200 acres for Renew Power's upcoming 500MW project.",
//             images: sharedImages,
//         },
//         {
//             title: "Adani Green Energy - Land Acquisition",
//             description:
//                 "Critical Lease and Liaisoning services provided to Adani Green Energy for their 500MW project, covering an area of 800 acres.",
//             images: sharedImages,
//         },
//         {
//             title: "ACME Solar - Land Acquisition",
//             description:
//                 "Securing a significant 800-acre site through Lease and Liaisoning to support ACME Solar's massive 1200MW development project.",
//             images: sharedImages,
//         },
//         {
//             title: "O2 Power - Land Aggregation",
//             description:
//                 "Provision of Lease and Liaisoning expertise to O2 Power, acquiring a substantial area of 1600 acres for the 450MW development.",
//             images: sharedImages,
//         },
//     ];

//     const handlePrevImage = (serviceIndex) => {
//         setCurrentImageIndex(prev => {
//             const currentIndex = prev[serviceIndex] || 0;
//             const newIndex = currentIndex === 0 ? services[serviceIndex].images.length - 1 : currentIndex - 1;
//             return { ...prev, [serviceIndex]: newIndex };
//         });
//     };

//     const handleNextImage = (serviceIndex) => {
//         setCurrentImageIndex(prev => {
//             const currentIndex = prev[serviceIndex] || 0;
//             const newIndex = (currentIndex + 1) % services[serviceIndex].images.length;
//             return { ...prev, [serviceIndex]: newIndex };
//         });
//     };

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-16 px-4">
//             <div className="max-w-7xl mx-auto">
//                 {/* Services List */}
//                 <div className="space-y-8">
//                     {services.map((service, index) => {
//                         const currentIndex = currentImageIndex[index] || 0;
//                         const currentImage = service.images[currentIndex];

//                         return (
//                             <div
//                                 key={index}
//                                 className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden"
//                             >
//                                 {/* Header Section */}
//                                 <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center p-6 gap-4">
//                                     <div className="flex-1">
//                                         <h2 className="text-2xl lg:text-3xl font-bold text-[#56B444] mb-2">
//                                             {service.title}
//                                         </h2>
//                                         <p className="text-gray-600 text-sm lg:text-base leading-relaxed max-w-3xl">
//                                             {service.description}
//                                         </p>
//                                     </div>

//                                     {/* Action Button */}
//                                     <div className="flex gap-3 flex-shrink-0">
//                                         <button
//                                             onClick={() => handleViewClick(service.title)}
//                                             className="bg-[#189EFF] hover:bg-blue-600 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
//                                         >
//                                             Click To View
//                                         </button>
//                                     </div>
//                                 </div>

//                                 {/* Image Carousel Section - Always Visible */}
//                                 <div className="p-6 pt-0">
//                                     <div className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500">
//                                         <div className="relative h-96 overflow-hidden">
//                                             <img
//                                                 src={currentImage.src}
//                                                 alt={currentImage.label}
//                                                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                                             />

//                                             {/* Gradient Overlay */}
//                                             <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

//                                             {/* Label */}
//                                             <div className="absolute bottom-4 left-4 right-4">
//                                                 <h4 className="text-white text-xl font-bold">
//                                                     {currentImage.label}
//                                                 </h4>
//                                             </div>

//                                             {/* Navigation Arrows */}
//                                             {service.images.length > 1 && (
//                                                 <>
//                                                     {/* Left Arrow */}
//                                                     <button
//                                                         onClick={() => handlePrevImage(index)}
//                                                         className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 hover:bg-white border-2 border-gray-800 flex items-center justify-center transition-all duration-300 transform hover:scale-110 active:scale-95 opacity-0 group-hover:opacity-100"
//                                                         aria-label="Previous image"
//                                                     >
//                                                         <ChevronLeft className="w-6 h-6 text-gray-800" />
//                                                     </button>

//                                                     {/* Right Arrow */}
//                                                     <button
//                                                         onClick={() => handleNextImage(index)}
//                                                         className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 hover:bg-white border-2 border-gray-800 flex items-center justify-center transition-all duration-300 transform hover:scale-110 active:scale-95 opacity-0 group-hover:opacity-100"
//                                                         aria-label="Next image"
//                                                     >
//                                                         <ChevronRight className="w-6 h-6 text-gray-800" />
//                                                     </button>
//                                                 </>
//                                             )}

//                                             {/* Dots Indicator */}
//                                             {service.images.length > 1 && (
//                                                 <div className="absolute bottom-4 right-4 flex gap-2">
//                                                     {service.images.map((_, imgIndex) => (
//                                                         <div
//                                                             key={imgIndex}
//                                                             className={`w-2 h-2 rounded-full transition-all duration-300 ${imgIndex === currentIndex
//                                                                     ? 'bg-white w-6'
//                                                                     : 'bg-white/50'
//                                                                 }`}
//                                                         />
//                                                     ))}
//                                                 </div>
//                                             )}
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         );
//                     })}
//                 </div>

//                 {/* Bottom Text Banner */}
//                 <div className="mt-16 text-center">
//                     <h3 className="text-2xl lg:text-3xl font-bold leading-relaxed">
//                         We Take Pride In Our Track Record Of{' '}
//                         <span className="text-[#189EFF]">
//                             Completing Numerous Projects, Consistently Earning Accolades For Our Excellence,
//                         </span>
//                     </h3>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default ServicesShowcase;

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SubstationProject from '../assets/HomeImg2.jpg'

const ServicesShowcase = ({ onViewProjects }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState({});
    const navigate = useNavigate();

    const handleViewClick = (serviceTitle) => {
        navigate(`/services?title=${encodeURIComponent(serviceTitle)}`);
    };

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

    const services = [
        {
            title: "Adani Green Energy Ltd. - Wind Infrastructure",
            description:
                "This project involves crucial civil work for the client's wind farm, including Wind Foundation construction, PSS (Power Supply System), RMC Supply, and Piling Civil Work for a large-scale project.",
            images: sharedImages,
        },
        {
            title: "Adani Green Energy Ltd. - 500 MW EPC",
            description:
                "MSC was awarded the 500 MW EPC Project for Adani Green Energy in Rajasthan, encompassing a comprehensive scope of work for project execution.",
            images: sharedImages,
        },
        {
            title: "Renew Power - Civil Works Package",
            description:
                "A significant civil package including 15000 CUM RMC Supply, Piling, Road construction, and Boundary Wall Work for Renew Power's infrastructure needs.",
            images: sharedImages,
        },
        {
            title: "PGCIL - Substation Extension",
            description:
                "This specialized project involved the 765 KVA Switchyard for Substation Extension Packages (S02) in Fatehghar and Bhadla, demonstrating high-voltage experience.",
            images: sharedImages,
        },
        {
            title: "O2 Power - Infrastructure",
            description:
                "Construction and infrastructure support including Piling, Road construction, and Boundary Wall Work for the O2 Power project.",
            images: sharedImages,
        },
        {
            title: "HRRL - Raw Water Reservoir",
            description:
                "This non-power infrastructure project involved the Construction of a Raw Reservoir at Nachana, showcasing core civil and road contracting roots.",
            images: sharedImages,
        },
        {
            title: "NTPC - Solar Piling",
            description:
                "Execution of a 150MW Solar Project scope that included Piling Work, Area Leveling, and Road Work for the central government utility.",
            images: sharedImages,
        },
        {
            title: "Renew Power - Land Aggregation",
            description:
                "Successful execution of the Lease and Liaisoning work, securing a large parcel of 1200 acres for Renew Power's upcoming 500MW project.",
            images: sharedImages,
        },
        {
            title: "Adani Green Energy - Land Acquisition",
            description:
                "Critical Lease and Liaisoning services provided to Adani Green Energy for their 500MW project, covering an area of 800 acres.",
            images: sharedImages,
        },
        {
            title: "ACME Solar - Land Acquisition",
            description:
                "Securing a significant 800-acre site through Lease and Liaisoning to support ACME Solar's massive 1200MW development project.",
            images: sharedImages,
        },
        {
            title: "O2 Power - Land Aggregation",
            description:
                "Provision of Lease and Liaisoning expertise to O2 Power, acquiring a substantial area of 1600 acres for the 450MW development.",
            images: sharedImages,
        },
    ];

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
                        onClick={onViewProjects}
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
                                            {service.description}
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
                                                <div className="relative  overflow-hidden">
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
                    <h3 className="text-3xl lg:text-4xl font-bold leading-relaxed">
                        We Take Pride In Our Track Record Of{' '}
                        <span className="text-[#189EFF]">
                            Completing Numerous Projects, Consistently Earning Accolades For Our Excellence, reliability, and professionalism 
                        </span>
                    </h3>
                </div>
            </div>
        </div>
    );
};

export default ServicesShowcase;
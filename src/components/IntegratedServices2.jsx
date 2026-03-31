// import React from 'react';
// import ServiceImg1 from '../assets/WindFoundation.jpg';
// import ServiceImg2 from '../assets/ServicesImg2.jpg';
// import ServiceImg3 from '../assets/SubstationProject.jpg';
// import ShopwareLogo from '../assets/ShopwareLogo.png';
// import ShopifyLogo from '../assets/ShopifyLogo.png';
// import AdobeLogo from '../assets/AdobeLogo.png';
// import MagnetoLogo from '../assets/MagnetoLogo.png';
// import OdooLogo from '../assets/OdooLogo.png';
// import SaleForceLogo from '../assets/SaleForceLogo.png';

// const IntegratedServices2 = () => {
//     const services = [
//         {
//             title: "Solar EPC Solutions",
//             image: ServiceImg1,
//             alt: "Solar panels in natural landscape"
//         },
//         {
//             title: "Windmills EPC Solutions",
//             image: ServiceImg2,
//             alt: "Wind turbines in mountainous landscape at sunset"
//         },
//         {
//             title: "Windmills EPC Solutions",
//             image: ServiceImg3,
//             alt: "Modern wind turbines in green field"
//         }
//     ];

//     const logos = [
//         { src: SaleForceLogo, alt: "Salesforce" },
//         { src: OdooLogo, alt: "Odoo" },
//         { src: MagnetoLogo, alt: "Magento" },
//         { src: AdobeLogo, alt: "Adobe" },
//         { src: ShopifyLogo, alt: "Shopify" },
//         { src: ShopwareLogo, alt: "Shopware" }
//     ];

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
//             {/* Header Section */}
//             <div className="container mx-auto px-4 p-16 lg:p-24">
//                 <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
//                     <div className="lg:max-w-xl mb-8 lg:mb-2">
//                         <h1 className="text-3xl lg:text-3xl xl:text-3xl font-bold text-[#56B444] mb-1 leading-tight">
//                             Explore Some Of Our Notable Projects
//                         </h1>
//                         <p className="text-lg lg:text-lg text-gray-600 leading-relaxed">
//                             Building a greener future through expert
//                         </p>
//                         <h1 className="text-lg lg:text-lg text-gray-600 leading-relaxed">construction and engineering.</h1>
//                     </div>
//                     <div className="flex flex-col-reverse">
//                         <button className="bg-[#007FBE] hover:bg-blue-500 text-white px-8 py-4 rounded-full text-normal  transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
//                             See More
//                         </button>
//                     </div>
//                 </div>

//                 {/* Services Cards */}
//                 <div className="grid grid-cols-1  lg:grid-cols-3 gap-8 lg:gap-8 mb-8">
//                     {services.map((service, index) => (
//                         <div
//                             key={index}
//                             className="group relative overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white"
//                         >
//                             <div className="relative h-100 lg:h-130 overflow-hidden">
//                                 <img
//                                     src={service.image}
//                                     alt={service.alt}
//                                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                                 />

//                                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80"></div>
//                                 <div className="absolute bottom-0 left-0 right-0 h-0 bg-black/10 transition-all duration-500 group-hover:h-1/4"></div>

//                                 <div className="absolute flex flex-col justify-center items-center bottom-6 left-6 right-6 z-10">
//                                     <h3 className="text-white text-xl lg:text-2xl font-bold leading-tight mb-4">
//                                         {service.title}
//                                     </h3>

//                                     <button className="bg-[#007FBE] hover:bg-blue-500 text-white px-8 py-2 rounded-full text-normal  transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
//                                         Explore
//                                     </button>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>

//                 {/* Partner Logos */}
//                 <div className="bg-white shadow-lg p-6">
//                     <div className="overflow-hidden">
//                         <div className="flex animate-scroll space-x-12 lg:space-x-16">
//                             {[...logos, ...logos].map((logo, index) => (
//                                 <div
//                                     key={index}
//                                     className="flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity duration-300"
//                                 >
//                                     <img
//                                         src={logo.src}
//                                         alt={logo.alt}
//                                         className="h-12 lg:h-16 object-contain"
//                                     />
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Custom CSS for scrolling animation */}
//             <style jsx>{`
//                 @keyframes scroll {
//                     0% {
//                         transform: translateX(0);
//                     }
//                     100% {
//                         transform: translateX(-50%);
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

// export default IntegratedServices2;

// import React, { useState } from 'react';
// import ServiceImg1 from '../assets/WindFoundation.jpg';
// import ServiceImg2 from '../assets/ServicesImg2.jpg';
// import ServiceImg3 from '../assets/SubstationProject.jpg';
// import ShopwareLogo from '../assets/ShopwareLogo.png';
// import ShopifyLogo from '../assets/ShopifyLogo.png';
// import AdobeLogo from '../assets/AdobeLogo.png';
// import MagnetoLogo from '../assets/MagnetoLogo.png';
// import OdooLogo from '../assets/OdooLogo.png';
// import SaleForceLogo from '../assets/SaleForceLogo.png';
// import { ProjectData } from '../data/ProjectData';

// const IntegratedServices2 = ({ onViewProjects }) => {
//     const [hoveredCard, setHoveredCard] = useState(null);

//     const services = ProjectData.map((project, index) => ({
//         title: project.title,
//         details: project.details,
//         value: project.value,
//         location: project.location,
//         image: index % 3 === 0 ? ServiceImg1 : index % 3 === 1 ? ServiceImg2 : ServiceImg3,
//         alt: project.title
//     }));

//     // const services = [
//     //     {
//     //         title: "Solar EPC Solutions",
//     //         image: ServiceImg1,
//     //         alt: "Solar panels in natural landscape"
//     //     },
//     //     {
//     //         title: "Windmills EPC Solutions",
//     //         image: ServiceImg2,
//     //         alt: "Wind turbines in mountainous landscape at sunset"
//     //     },
//     //     {
//     //         title: "Substations & Civils",
//     //         image: ServiceImg3,
//     //         alt: "Modern wind turbines in green field"
//     //     }
//     // ];

//     const logos = [
//         { src: SaleForceLogo, alt: "Salesforce" },
//         { src: OdooLogo, alt: "Odoo" },
//         { src: MagnetoLogo, alt: "Magento" },
//         { src: AdobeLogo, alt: "Adobe" },
//         { src: ShopifyLogo, alt: "Shopify" },
//         { src: ShopwareLogo, alt: "Shopware" }
//     ];

//     const handleCaseStudy = (title) => {
//         console.log(`Viewing case study: ${title}`);
//     };

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
//             {/* Header Section */}
//             <div className="container w-full mx-auto justify-center md:px-24">
//                 <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
//                     <div className="lg:max-w-xl mb-8 lg:mb-2">
//                         <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#56B444] mb-1 leading-tight">
//                             Explore Some Of Our Notable Projects
//                         </h1>
//                         <p className="text-lg text-gray-600 leading-relaxed">
//                             Building a greener future through expert construction and engineering.
//                         </p>
//                     </div>
//                     <div className="flex flex-col-reverse">
//                         <button onClick={ onViewProjects } className="bg-[#007FBE] hover:bg-blue-500 text-white px-8 py-4 rounded-full text-normal transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
//                             See More
//                         </button>
//                     </div>
//                 </div>

//                 {/* Services Cards */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-10">
//                     {services.map((service, index) => (
//                         <div
//                             key={index}
//                             className="group relative overflow-hidden  shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
//                             onMouseEnter={() => setHoveredCard(index)}
//                             onMouseLeave={() => setHoveredCard(null)}
//                         >
//                             <div className="relative h-125 overflow-hidden">
//                                 <img
//                                     src={service.image}
//                                     alt={service.alt}
//                                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                                 />

//                                 {/* Dark Overlay */}
//                                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

//                                 {/* Title & Button */}
//                                 <div className="absolute bottom-0 left-0 right-0 p-6 text-white text-center">
//                                     <h3 className="text-xl lg:text-2xl font-bold mb-2">
//                                         {service.title}
//                                     </h3>

//                                     {/* Button only on hover */}
//                                     <div
//                                         className={`transition-all duration-500 ${hoveredCard === index
//                                                 ? 'opacity-100 translate-y-0 max-h-20'
//                                                 : 'opacity-0 translate-y-4 max-h-0'
//                                             }`}
//                                     >
//                                         <button
//                                             onClick={() => handleCaseStudy(service.title)}
//                                             className="bg-[#189EFF] hover:bg-blue-600 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95"
//                                         >
//                                             View Case Study
//                                         </button>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>

//                 {/* Partner Logos */}
//                 <div className="bg-white shadow-lg p-6">
//                     <div className="overflow-hidden">
//                         <div className="flex animate-scroll space-x-12 lg:space-x-16">
//                             {[...logos, ...logos].map((logo, index) => (
//                                 <div
//                                     key={index}
//                                     className="flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity duration-300"
//                                 >
//                                     <img
//                                         src={logo.src}
//                                         alt={logo.alt}
//                                         className="h-12 lg:h-16 object-contain"
//                                     />
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Custom CSS for scrolling animation */}
//             <style jsx>{`
//         @keyframes scroll {
//           0% {
//             transform: translateX(0);
//           }
//           100% {
//             transform: translateX(-50%);
//           }
//         }
//         .animate-scroll {
//           animation: scroll 30s linear infinite;
//         }
//         .animate-scroll:hover {
//           animation-play-state: paused;
//         }
//       `}</style>
//         </div>
//     );
// };

// export default IntegratedServices2;

import React, { useState } from 'react';
import ServiceImg1 from '../assets/WindFoundation.jpg';
import ServiceImg2 from '../assets/ServicesImg2.jpg';
import ServiceImg3 from '../assets/SubstationProject.jpg';
import ShopwareLogo from '../assets/ShopwareLogo.png';
import ShopifyLogo from '../assets/ShopifyLogo.png';
import AdobeLogo from '../assets/AdobeLogo.png';
import MagnetoLogo from '../assets/MagnetoLogo.png';
import OdooLogo from '../assets/OdooLogo.png';
import SaleForceLogo from '../assets/SaleForceLogo.png';
import { ProjectData } from '../data/ProjectData';
import { useNavigate } from 'react-router-dom';

const IntegratedServices2 = ({ onViewProjects }) => {
    const [hoveredCard, setHoveredCard] = useState(null);
    const navigate = useNavigate();

    // Map project data to service cards
    const services = ProjectData.slice(0, 3).map((project, index) => ({
        title: project.title,
        details: project.details,
        value: project.value,
        location: project.location,
        image: index === 0 ? ServiceImg1 : index === 1 ? ServiceImg2 : ServiceImg3,
        alt: project.title
    }));

    const logos = [
        { src: SaleForceLogo, alt: "Salesforce" },
        { src: OdooLogo, alt: "Odoo" },
        { src: MagnetoLogo, alt: "Magento" },
        { src: AdobeLogo, alt: "Adobe" },
        { src: ShopifyLogo, alt: "Shopify" },
        { src: ShopwareLogo, alt: "Shopware" }
    ];

    const handleCaseStudy = (title) => {
        navigate(`/services?title=${encodeURIComponent(title)}`);
    };


    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
            {/* Header Section */}
            <div className="container w-full mx-auto justify-center px-4 md:px-24">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
                    <div className="lg:max-w-xl mb-4 lg:mb-2">
                        <h1 className="text-2xl lg:text-4xl xl:text-5xl font-bold text-[#56B444] mb-1 leading-tight">
                            Explore Some Of Our Notable Projects
                        </h1>
                        <p className="text-sm md:text-lg text-gray-600 leading-relaxed">
                            Building a greener future through expert construction and engineering.
                        </p>
                    </div>
                    <div className="flex flex-col-reverse">
                        <button
                            onClick={onViewProjects}
                            className="bg-[#007FBE] hover:bg-blue-500 text-white px-4 py-2 md:px-8 md:py-4 rounded-full text-normal transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                        >
                            See More
                        </button>
                    </div>
                </div>

                {/* Project Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-10">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                            onMouseEnter={() => setHoveredCard(index)}
                            onMouseLeave={() => setHoveredCard(null)}
                        >
                            <div className="relative h-95 md:h-125 overflow-hidden">
                                <img
                                    src={service.image}
                                    alt={service.alt}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                {/* Dark Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                                {/* Title & Button */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white text-center">
                                    <h3 className="text-xl lg:text-2xl font-bold mb-2">{service.title}</h3>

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
                                            Explore
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Partner Logos */}
                <div className="bg-white shadow-lg p-6">
                    <div className="overflow-hidden">
                        <div className="flex animate-scroll space-x-12 lg:space-x-16">
                            {[...logos, ...logos].map((logo, index) => (
                                <div
                                    key={index}
                                    className="flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity duration-300"
                                >
                                    <img src={logo.src} alt={logo.alt} className="h-12 lg:h-16 object-contain" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Custom CSS for scrolling animation */}
            <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 4s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
        </div>
    );
};

export default IntegratedServices2;

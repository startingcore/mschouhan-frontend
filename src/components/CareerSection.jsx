
// import React from "react";
// import UglyGuy from "../assets/UglyGuy.png";

// const CareerSection = () => {
//     return (
//         <div className="w-full flex justify-center px-4 py-8 relative">
//             {/* Green Background */}
//             <div className="bg-[#4CAF50] rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl w-full max-w-6xl px-6 md:px-12 py-10 md:py-16 flex flex-col md:flex-row items-center md:items-start">

//                 {/* Left Content */}
//                 <div className="text-center md:text-left md:max-w-md z-10">
//                     <h2 className="text-white text-xl md:text-3xl font-semibold leading-snug">
//                         Advance Your Career and Join Us <br />
//                         in Building a Sustainable World!
//                     </h2>

//                     <button className="mt-6 px-6 py-3 bg-[#007FBE] text-white rounded-full text-sm md:text-base font-medium hover:bg-[#006ca0] transition">
//                         Explore Our Careers
//                     </button>
//                 </div>
//             </div>

//             {/* Right Image - positioned absolutely */}
//             <div className="absolute right-6 bottom-8 right-20 lg:right-60">
//                 <img
//                     src={UglyGuy}
//                     alt="Career Person"
//                     className="w-40 md:w-56 lg:w-92 xl:w-92 object-contain"
//                 />
//             </div>
//         </div>
//     );
// };

// export default CareerSection;


import React from "react";
import UglyGuy from "../assets/UglyGuy.png";

const CareerSection = () => {

    return (
        <div className="w-full flex justify-center px-4 sm:px-6 lg:px-8 py-4 sm:py-12 lg:py-16 relative mt-10">
            {/* Green Background Container */}
            <div className="bg-[#4CAF50] rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl w-full max-w-6xl relative">

                {/* Content Container */}
                <div className="px-6 sm:px-8 md:px-12 lg:px-16 py-8 sm:py-12 md:py-16 lg:py-20 flex flex-col md:flex-row items-center md:items-start">

                    {/* Left Content */}
                    <div className="text-center md:text-left md:max-w-md lg:max-w-lg xl:max-w-xl z-10 mb-8 md:mb-0">
                        <h2 className="text-white text-xl sm:text-2xl md:text-2xl lg:text-3xl xl:text-3xl font-semibold leading-tight sm:leading-snug md:leading-tight mb-6 sm:mb-8">
                            <span className="block">Join our extensive network of over 200 </span>
                            <span className="block">trusted subcontractors and contractors and grow with MSC.</span>
                        </h2>

                        <button className="bg-[#007FBE] hover:bg-blue-500 text-white px-8 py-4 rounded-full text-normal  transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
                            Partner With Us
                        </button>
                    </div>

                    {/* Spacer for desktop layout */}
                    <div className="hidden md:block flex-1"></div>
                </div>

                {/* Right Image - Responsive positioning */}
                <div className="absolute  bottom-0 right-0 md:bottom-0 md:right-4 lg:right-8 xl:right-16">
                    {/* Mobile and Small Tablets */}
                    <div className="block md:hidden">
                        <img
                            src={UglyGuy}
                            alt="Career Person"
                            className="w-20  object-contain opacity-0"
                        />
                    </div>

                    {/* Medium screens and up */}
                    <div className="hidden md:block">
                        <img
                            src={UglyGuy}
                            alt="Career Person"
                            className="w-48 md:w-85 lg:w-95 xl:w-112 2xl:w-112 h-auto object-contain"
                        />
                    </div>
                </div>

                {/* Alternative layout for very small screens */}
 
            </div>
        </div>

    );
};

export default CareerSection;
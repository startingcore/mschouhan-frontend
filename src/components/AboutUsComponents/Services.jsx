
import React from "react";
import windIcon from "../../assets/ServicesLogos/windmill.webp";
import solarIcon from "../../assets/ServicesLogos/mingcute_solar-panel-line.webp";
import powerIcon from "../../assets/ServicesLogos/mdi_power-to-grid.webp";
import rmcIcon from "../../assets/ServicesLogos/game-icons_concrete-bag.webp";
import roadIcon from "../../assets/ServicesLogos/game-icons_road.webp";
import mapIcon from "../../assets/ServicesLogos/uil_map-pin.webp";

const Services = () => {
    const services = [
        {
            id: 1,
            title: "Wind Foundations",
            icon: windIcon,
            bgColor: "bg-white",
            textColor: "text-[#007FBE]",
            iconBg: "bg-[#56B444]",
        },
        {
            id: 2,
            title: "Solar EPC",
            icon: solarIcon,
            bgColor: "bg-[#007FBE]",
            textColor: "text-white",
            iconBg: "bg-[#56B444]",
        },
        {
            id: 3,
            title: "Switchyard & Substation",
            icon: powerIcon,
            bgColor: "bg-white",
            textColor: "text-[#007FBE]",
            iconBg: "bg-[#56B444]",
        },
        {
            id: 4,
            title: "RMC Supply",
            icon: rmcIcon,
            bgColor: "bg-[#007FBE]",
            textColor: "text-white",
            iconBg: "bg-[#56B444]",
        },
        {
            id: 5,
            title: "Road & Infrastructure",
            icon: roadIcon,
            bgColor: "bg-white",
            textColor: "text-[#007FBE]",
            iconBg: "bg-[#56B444]",
        },
        {
            id: 6,
            title: "Land & Liaisoning",
            icon: mapIcon,
            bgColor: "bg-[#007FBE]",
            textColor: "text-white",
            iconBg: "bg-[#56B444]",
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-blue-100 py-12 px-0 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Title */}
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center text-gray-800 mb-12 sm:mb-16 animate-fade-in">
                    Services
                </h1>

                {/* Services Grid */}
                <div className="grid grid-cols-1 justify-items-center sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-10 lg:gap-10 ">
                    {services.map((service, index) => (
                        <div
                            key={service.id}
                            className={`group ${service.bgColor} w-[271px] h-[181px] md:w-[271px] md:h-[181px] hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 p-8 sm:p-10 flex flex-col items-center justify-center min-h-[250px] sm:min-h-[280px] cursor-pointer overflow-hidden relative`}
                            style={{
                                animation: `slideUp 0.6s ease-out ${index * 0.1}s both`,
                            }}
                        >
                            {/* Background animation effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            {/* Icon Container */}
                            <div
                                className={` w-5 h-5 sm:w-20 sm:h-20  flex items-center justify-center mb-3 transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 relative z-10 shadow-md`}
                            >
                                <img
                                    src={service.icon}
                                    alt={service.title}
                                    className={`${service.iconBg} w-6 h-6 sm:w-8 sm:h-8 object-contain`}
                                />
                            </div>

                            {/* Divider Line */}
                            <div
                                className={`w-16 h-1 ${service.bgColor === "bg-white" ? "bg-[#007FBE]" : "bg-white"
                                    } mb-6 rounded-full transform group-hover:w-24 transition-all duration-500 relative z-10`}
                            ></div>

                            {/* Title */}
                            <h3
                                className={`${service.textColor} text-xl sm:text-2xl font-bold text-center leading-tight relative z-10 group-hover:scale-105 transition-transform duration-300`}
                            >
                                {service.title}
                            </h3>

                            {/* Hover glow effect */}
                            <div
                                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
                                style={{
                                    background: `radial-gradient(circle at center, ${service.bgColor === "bg-white" ? "#007FBE" : "#56B444"
                                        }, transparent 70%)`,
                                }}
                            ></div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
        </div>
    );
};

export default Services;

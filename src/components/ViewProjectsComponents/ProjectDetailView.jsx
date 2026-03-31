import React, { useState } from 'react';
import { Wind, MapPin, IndianRupee, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLocation } from "react-router-dom";
import Windmill from "../../assets/WindMillLogo.png"
import Location from "../../assets/Location.png"
import Value from "../../assets/Value.png"

const ProjectDetailView = ({ project }) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [hoveredCard, setHoveredCard] = useState(null);
    const location = useLocation();
    const { title } = location.state || {};

    if (!project) {
        return <p className="text-center text-gray-600">No project found.</p>;
    }

    const projectImages = [
        "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=600&fit=crop"
    ];

    const similarProjects = [
        {
            title: "Foundation & Vision",
            description: "Early infrastructure development with focus on renewable energy foundations",
            image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&h=400&fit=crop"
        },
        {
            title: "Scaling Wind Energy",
            description: "Expanded operations to large-scale wind turbine installations",
            image: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=600&h=400&fit=crop"
        },
        {
            title: "High-Voltage Infrastructure",
            description: "Development of critical electrical grid infrastructure",
            image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&h=400&fit=crop"
        },
        {
            title: "Solar Integration",
            description: "Large-scale solar farm development and integration",
            image: "https://images.unsplash.com/photo-1509390026775-29c7e558efd5?w=600&h=400&fit=crop"
        }
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % similarProjects.length);
        console.log(project);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + similarProjects.length) % similarProjects.length);
    };

    const getVisibleProjects = () => {
        const visible = [];
        for (let i = 0; i < 3; i++) {
            const index = (currentSlide + i) % similarProjects.length;
            visible.push({ ...similarProjects[index], originalIndex: index });
        }
        return visible;
    };

    const handleExplore = (projectTitle) => {
        console.log(`Exploring project: ${projectTitle}`);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white p-8 md:py-12 ">
            <div className="max-w-7xl mx-auto">
                {/* Project Header */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                    <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-4 w-full justify-around text-xl sm:text-2xl">
                        <div className="flex items-center gap-2 text-[#189EFF]">
                            <img src={Windmill} alt="Windmill icon" className="w-6 h-6" />
                            <span className="font-semibold">{project.sector}</span>
                        </div>
                        <div className="hidden sm:block"><span className='text-5xl text-[#56B444]'>|</span></div>
                        <div className="flex items-center gap-2 text-gray-600">
                            <img src={Location} alt="Location icon" className="w-6 h-6" />
                            <span>{project.location}</span>
                        </div>
                        <div className="hidden sm:block"><span className='text-5xl text-[#56B444]'>|</span></div>
                        <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full">
                            <img src={Value} alt="Value icon" className="w-6 h-6" />
                            <span className="font-semibold text-gray-700">{project.value}</span>
                        </div>
                    </div>

                    <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                        {project.details}
                    </p>
                </div>

                {/* Project Images Grid */}
                <div className="grid grid-cols-2 gap-4 mb-12">
                    {projectImages.map((image, index) => (
                        <div
                            key={index}
                            className="relative overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group"
                        >
                            <div className="relative  overflow-hidden">
                                <img
                                    src={image}
                                    alt={`Project image ${index + 1}`}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Similar Projects Section */}
                <div className="mb-8">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h2 className="text-2xl lg:text-3xl font-bold text-[#56B444] mb-2">
                                Our Similar Projects
                            </h2>
                            <p className="text-gray-600 text-sm lg:text-base">
                                Pioneering progress in regions of MSC Infrastructure
                            </p>
                        </div>

                        {/* Navigation Arrows */}
                        <div className="flex gap-3">
                            <button
                                onClick={prevSlide}
                                className="w-10 h-10 rounded-full border-2 border-gray-800 flex items-center justify-center hover:bg-gray-100 transition-all duration-300 transform hover:scale-110 active:scale-95"
                                aria-label="Previous projects"
                            >
                                <ChevronLeft className="w-5 h-5 text-gray-800" />
                            </button>
                            <button
                                onClick={nextSlide}
                                className="w-10 h-10 rounded-full border-2 border-gray-800 flex items-center justify-center hover:bg-gray-100 transition-all duration-300 transform hover:scale-110 active:scale-95"
                                aria-label="Next projects"
                            >
                                <ChevronRight className="w-5 h-5 text-gray-800" />
                            </button>
                        </div>
                    </div>

                    {/* Similar Projects Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {getVisibleProjects().map((project, index) => (
                            <div
                                key={index}
                                className="group relative overflow-hidden  shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                                onMouseEnter={() => setHoveredCard(project.originalIndex)}
                                onMouseLeave={() => setHoveredCard(null)}
                            >
                                <div className="relative h-125 overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />

                                    {/* Dark Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                                    {/* Content - Always visible title */}
                                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                        <h3 className="text-xl lg:text-2xl font-bold mb-2">
                                            {project.title}
                                        </h3>

                                        {/* Description and Button - Appears on hover */}
                                        <div className={`transition-all duration-500 ${hoveredCard === project.originalIndex
                                                ? 'opacity-100 translate-y-0 max-h-32'
                                                : 'opacity-0 translate-y-4 max-h-0'
                                            }`}>
                                            <p className="text-sm mb-4 leading-relaxed">
                                                {project.description}
                                            </p>
                                            <button
                                                onClick={() => handleExplore(project.title)}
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
                </div>
            </div>
        </div>
    );
};

export default ProjectDetailView;
import React, { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import MainLogo from '../../assets/MainLogo.png'
import HeroImage1 from '../../assets/AboutUsHeroPhoto.webp'
import HeroImage2 from '../../assets/HomeImg2.jpg'
import HeroImage3 from '../../assets/HomeImg3.webp'
import HeroImage4 from '../../assets/HomeImg4.jpg'
import HeroImage5 from '../../assets/HomeImg5.jpg'
import { useLocation } from "react-router-dom";
import ContactFormModal from '../CreateFormModal'
import SharedNavbar from '../SharedNavbar'

const HeroSection = ({ project, onViewProjects }) => {
    const navigate = useNavigate()

    const heroImages = [HeroImage1, HeroImage2, HeroImage3, HeroImage4, HeroImage5]
    const [currentIndex, setCurrentIndex] = useState(0)

    const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % heroImages.length)
    const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length)
    const goToSlide = (index) => setCurrentIndex(index)

    return (
        <div className='w-full h-screen'>
            <SharedNavbar />

            {/* Hero Section */}
            <div
                className="relative h-[calc(100vh-80px)] bg-cover bg-center bg-black flex items-end  "
                style={{ backgroundImage: `url(${heroImages[currentIndex]})` }}
            >
                {/* Overlay for better text readability */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_30%,rgba(0,0,0,0.7)_70%)] pointer-events-none"></div>

                <button
                    onClick={prevSlide}
                    className="absolute left-5 top-1/2 transform -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-2 rounded-full z-20"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Right Arrow */}
                <button
                    onClick={nextSlide}
                    className="absolute right-5 top-1/2 transform -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-2 rounded-full z-20"
                >
                    <ChevronRight className="w-6 h-6" />
                </button>
                <div className='relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6  pb-12 lg:pb-20'>
                    <div className='flex flex-col lg:flex-row lg:justify-between lg:items-end gap-5 md:gap-10'>
                        {/* Left Content */}
                        <div className='text-white font-bold flex flex-col mr-4'>
                            <h1 className='text-2xl sm:text-3xl lg:text-4xl xl:text-[51.87px] leading-tight lg:leading-[113%] font-inter mb-3 lg:mb-10'>
                                <p className="block ">{project?.title || "Project Details"}</p>
                            </h1>
                            <button onClick={onViewProjects} className='self-start font-inter font-normal text-sm lg:text-[14.59px] leading-5 lg:leading-[20.27px] px-3 lg:px-[32.42px] py-2 lg:py-[12.97px] rounded-full bg-[#007FBE] hover:bg-[#005a8a] transition-colors duration-200'>
                                View Projects
                            </button>
                        </div>

                        {/* Right Content */}
                        <div className='text-white text-left md:text-right '>
                            <h2 className='text-sm sm:text-lg lg:text-xl'>
                                <span className="block">Providing end-to-end EPC solutions for wind</span>
                                <span className="block">and solar energy projects.</span>
                            </h2>
                        </div>
                    </div>
                </div>
                <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
                    {heroImages.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${currentIndex === index ? 'bg-[#007FBE] scale-125' : 'bg-white/70 hover:bg-white'
                                }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default HeroSection;
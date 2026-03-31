// import React, { useState } from 'react';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

// const ScaleImpactSection = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);

//   // Mock image URL (replace with your actual import)
//   const ScaleImg = "https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80";

//   const testimonials = [
//     {
//       id: 1,
//       quote: "Exceptional experience with Hartek Solar! Their timely delivery and teamwork stand out making them a rising force in the Indian electrical industry.",
//       name: "Onkar Singh Pawha",
//       title: "MD, Axiom Cycles",
//       image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
//     },
//     {
//       id: 2,
//       quote: "Coming together of organisations like Hartek Group, which are specifically focused on decarbonising the planet, helps deploy better technologies.",
//       name: "Deepak Sharma",
//       title: "Zone President Greater India, MD & CEO, Schneider Electric",
//       image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop"
//     },
//     {
//       id: 3,
//       quote: "Hartek is a leading renewable company known for exceptional solar panel installation and after-sales services.",
//       name: "Deepak Aggarwal",
//       title: "MD, Bikaji Foods International Limited",
//       image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop"
//     }
//   ];


//   const nextSlide = () => {
//     setCurrentSlide((prev) => (prev + 1) % testimonials.length);
//   };

//   const prevSlide = () => {
//     setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
//   };

//   const goToSlide = (index) => {
//     setCurrentSlide(index);
//   };

//   return (
//     <div className="w-full bg-gray-50 px-20">
//       {/* Hero Section with Solar Image */}
//       <div className="relative w-full p-20">
//         {/* Image Container */}
//         <div className="relative h-64 sm:h-80 md:h-96 lg:h-[28rem] xl:h-[32rem] overflow-hidden">
//           <img
//             src={ScaleImg}
//             alt="Large scale solar farm"
//             className="w-full h-full object-cover"
//           />

//           {/* Custom gradient overlay */}
//           <div
//             className="absolute inset-0"
//             style={{
//               background: 'linear-gradient(270deg, rgba(33, 37, 41, 0) 0%, #212529 100%)'
//             }}
//           ></div>

//           {/* Content overlay */}
//           <div className="absolute inset-0 flex items-center">
//             <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-16">
//               <div className="max-w-xl">
//                 <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 lg:mb-6 leading-tight">
//                   Our Scale of Impact
//                 </h1>
//                 <p className="text-white/90 text-sm sm:text-base lg:text-lg xl:text-xl leading-relaxed">
//                   A snapshot of the vast scale of our contributions to renewable energy and infrastructure development
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Stats Section - Aligned with image width */}
//         <div
//           className="w-full  flex items-center p-5"
//           style={{ backgroundColor: '#56B444' }}
//         >
//           <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-16">
//             <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 lg:gap-8 text-center text-white">
//               <div>
//                 <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold mb-0.5 sm:mb-1">
//                   ₹ 160 Cr
//                 </div>
//                 <div className="text-xs sm:text-sm lg:text-base opacity-90 leading-tight">
//                   Net Worth
//                 </div>
//               </div>
//               <div>
//                 <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold mb-0.5 sm:mb-1">
//                   200+
//                 </div>
//                 <div className="text-xs sm:text-sm lg:text-base opacity-90 leading-tight">
//                   Subcontractors & Contractors
//                 </div>
//               </div>
//               <div>
//                 <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold mb-0.5 sm:mb-1">
//                   2nd
//                 </div>
//                 <div className="text-xs sm:text-sm lg:text-base opacity-90 leading-tight">
//                   Biggest in Jaisalmer
//                 </div>
//               </div>
//               <div>
//                 <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold mb-0.5 sm:mb-1">
//                   75+
//                 </div>
//                 <div className="text-xs sm:text-sm lg:text-base opacity-90 leading-tight">
//                   Transit Mixers & 65+ Dumpers
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Partners Section */}
//       <div className="py-12 sm:py-16 lg:py-20 xl:py-24">
//         <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-16">
//           <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 sm:mb-12 gap-6 lg:gap-8">
//             <div className="lg:max-w-2xl">
//               <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-800 mb-3 sm:mb-4 leading-tight">
//                 We Value Our Partnerships and Quality
//               </h2>
//               <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">
//                 Our core principles of safety, quality assurance, and streamlined logistics ensure project success.
//               </p>
//             </div>
//             <div className="flex-shrink-0">
//               <button
//                 className="w-full sm:w-auto text-white px-6 sm:px-8 py-3 sm:py-2 rounded-full text-base sm:text-lg font-sm transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
//                 style={{ backgroundColor: '#007FBE' }}
//               >
//                 Get in Touch
//               </button>
//             </div>
//           </div>

//           {/* Testimonials Carousel */}
//           <div className="relative">
//             {/* Mobile Carousel - Single card visible */}
//             <div className="block lg:hidden">
//               <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg">
//                 <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 italic">
//                   "{testimonials[currentSlide].quote}"
//                 </p>
//                 <div className="flex items-center">
//                   <img
//                     src={testimonials[currentSlide].image}
//                     alt={testimonials[currentSlide].name}
//                     className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover mr-3 sm:mr-4"
//                   />
//                   <div>
//                     <h4 className="text-gray-800 font-semibold text-sm sm:text-base">
//                       {testimonials[currentSlide].name}
//                     </h4>
//                     <p className="text-gray-600 text-xs sm:text-sm">
//                       {testimonials[currentSlide].position}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Desktop Grid - All cards visible */}
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
//               {testimonials.map((testimonial) => (
//                 <div
//                   key={testimonial.id}
//                   className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300"
//                 >
//                   <div className="mb-6">
//                     <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
//                       "{testimonial.quote}"
//                     </p>
//                   </div>

//                   <div className="flex items-center justify-between gap-4">
//                     <div>
//                       <h3 className="font-normal text-red-500 text-sm sm:text-base">
//                         {testimonial.name}
//                       </h3>
//                       <p className="text-xs sm:text-sm text-gray-600">
//                         {testimonial.title}
//                       </p>
//                     </div>
//                     <img
//                       src={testimonial.image}
//                       alt={testimonial.name}
//                       className="w-16 h-16 rounded-full object-cover ring-4 ring-orange-400"
//                     />

//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Navigation */}
//             <div className="flex items-center justify-center mt-6 sm:mt-8 space-x-4">
//               <button
//                 onClick={prevSlide}
//                 className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors duration-200"
//               >
//                 <ChevronLeft size={16} className="text-gray-600 sm:w-5 sm:h-5" />
//               </button>

//               <div className="flex flex-col items-center justify-center space-y-2">
//                 <div className="flex space-x-2">
//                   {testimonials.map((_, index) => (
//                     <button
//                       key={index}
//                       onClick={() => goToSlide(index)}
//                       className={`w-2 h-2 rounded-full transition-colors duration-200 ${index === currentSlide ? 'bg-gray-600' : 'bg-gray-300'
//                         }`}
//                     />
//                   ))}
//                 </div>
//                 <span className="text-gray-500 text-xs sm:text-sm">
//                   0{currentSlide + 1} of 0{testimonials.length}
//                 </span>
//               </div>

//               <button
//                 onClick={nextSlide}
//                 className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors duration-200"
//               >
//                 <ChevronRight size={16} className="text-gray-600 sm:w-5 sm:h-5" />
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ScaleImpactSection;
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ScaleImg from '../../assets/ScaleImg.jpg'
import ContactFormModal from '../CreateFormModal';

export default function ScaleImpactSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const openContactModal = () => setIsContactOpen(true);
  const closeContactModal = () => setIsContactOpen(false);


  const testimonials = [
    {
      id: 1,
      quote: "Exceptional experience with Hartek Solar! Their timely delivery and teamwork stand out making them a rising force in the Indian electrical industry.",
      name: "Onkar Singh Pawha",
      title: "MD, Axiom Cycles",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
    },
    {
      id: 2,
      quote: "Coming together of organisations like Hartek Group, which are specifically focused on decarbonising the planet, helps deploy better technologies.",
      name: "Deepak Sharma",
      title: "Zone President Greater India, MD & CEO, Schneider Electric",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop"
    },
    {
      id: 3,
      quote: "Hartek is a leading renewable company known for exceptional solar panel installation and after-sales services.",
      name: "Deepak Aggarwal",
      title: "MD, Bikaji Foods International Limited",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop"
    },
    {
      id: 4,
      quote: "Hartek’s professionalism and expertise are unmatched in the renewable sector.",
      name: "Ramesh Gupta",
      title: "CEO, GreenTech Solutions",
      image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=150&h=150&fit=crop"
    },
    {
      id: 5,
      quote: "Innovative and reliable, Hartek delivers projects on time with outstanding quality.",
      name: "Sunita Rao",
      title: "Director, EnergyPro Ltd",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop"
    },
    {
      id: 6,
      quote: "Working with Hartek has been a game-changer for our solar initiatives.",
      name: "Amit Verma",
      title: "COO, SolarGrid Inc",
      image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150&h=150&fit=crop"
    },
    {
      id: 7,
      quote: "Their team combines technical expertise with great client service.",
      name: "Priya Sharma",
      title: "Project Manager, EcoPower",
      image: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?w=150&h=150&fit=crop"
    },
    {
      id: 8,
      quote: "A trustworthy partner in scaling renewable energy solutions.",
      name: "Rohan Mehta",
      title: "Founder, SolarFuture",
      image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&h=150&fit=crop"
    },
    {
      id: 9,
      quote: "Their attention to detail and commitment is exemplary.",
      name: "Neha Kapoor",
      title: "Head of Operations, SunPower Co",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop"
    }
  ];

  const testimonialsPerSlide = 3;
  const totalSlides = Math.ceil(testimonials.length / testimonialsPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  // Get current group of testimonials to display
  const currentTestimonials = testimonials.slice(
    currentSlide * testimonialsPerSlide,
    currentSlide * testimonialsPerSlide + testimonialsPerSlide
  );

  return (
    <div className="w-full bg-gray-50 px-10">
      {/* Hero Section with Solar Image */}
      <div className="relative w-full px-4 sm:px-6 lg:px-12 xl:px-20 ">
        {/* Image Container */}
        <div className="relative h-48 sm:h-64 md:h-80 lg:h-96 xl:h-[32rem] overflow-hidden ">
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
                <h1 className="text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 lg:mb-4 xl:mb-6 leading-tight">
                  Our Scale of Impact
                </h1>
                <p className="text-white/90 text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl leading-relaxed">
                  A snapshot of the vast scale of our contributions to renewable energy and infrastructure development
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div
          className="w-full flex justify-between p-4 sm:p-5 lg:p-6 "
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

      {/* Partners Section */}
      <div className="md:p-15 bg-[#E9F8FF]">
        <div className="w-full px-1 sm:px-6 lg:px-12 xl:px-20 py-20 md:py-0">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 sm:mb-8 lg:mb-12 gap-4 sm:gap-6 lg:gap-8">
            <div className="lg:max-w-2xl">
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-800 mb-2 sm:mb-3 lg:mb-4 leading-tight">
                We Value Our Partnerships and Quality
              </h2>
              <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">
                Our core principles of safety, quality assurance, and streamlined logistics ensure project success.
              </p>
            </div>
            <div className="flex-shrink-0">
              <button
                onClick={openContactModal}
                className="bg-[#007FBE] hover:bg-blue-500 text-white px-4 py-2 md:px-8 md:py-4 rounded-full text-normal  transition-all duration-300 transform hover:scale-105 hover:shadow-lg"

              >
                Get in Touch
              </button>
            </div>
            <ContactFormModal isOpen={isContactOpen} onClose={closeContactModal} />
          </div>

          {/* Testimonials Section */}
          <div className="relative">
            {/* Mobile Carousel - Single card visible (below md breakpoint) */}
            <div className="block md:hidden">
              <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-lg">
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-5 sm:mb-6">
                  "{testimonials[currentSlide].quote}"
                </p>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-red-500 font-normal text-sm sm:text-base mb-0.5">
                      {testimonials[currentSlide].name}
                    </h4>
                    <p className="text-gray-600 text-xs sm:text-sm">
                      {testimonials[currentSlide].title}
                    </p>
                  </div>
                  <img
                    src={testimonials[currentSlide].image}
                    alt={testimonials[currentSlide].name}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover ring-4 ring-orange-400 flex-shrink-0"
                  />
                </div>
              </div>

              {/* Mobile Navigation */}
              <div className="flex items-center justify-center mt-6 space-x-4">
                <button
                  onClick={prevSlide}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors duration-200"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={18} className="text-gray-600" />
                </button>

                <div className="flex flex-col items-center justify-center space-y-2">
                  <div className="flex space-x-2">
                    {testimonials.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`w-2 h-2 rounded-full transition-colors duration-200 ${index === currentSlide ? 'bg-gray-600' : 'bg-gray-300'
                          }`}
                        aria-label={`Go to testimonial ${index + 1}`}
                      />
                    ))}
                  </div>
                  
                </div>

                <button
                  onClick={nextSlide}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors duration-200"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={18} className="text-gray-600" />
                </button>
              </div>
            </div>

            {/* Desktop Grid - All cards visible (md and above) */}

            <div className="hidden md:block">
              <div className="grid grid-cols-3 gap-4 sm:gap-5 lg:gap-6 xl:gap-8">
                {currentTestimonials.map((testimonial) => (
                  <div
                    key={testimonial.id}
                    className="bg-white rounded-2xl shadow-lg p-5 sm:p-6 lg:p-7 xl:p-8 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300"
                  >
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4">
                      "{testimonial.quote}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-normal text-[#56B444] text-sm sm:text-base truncate">
                          {testimonial.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 line-clamp-2">
                          {testimonial.title}
                        </p>
                      </div>
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-20 h-20 rounded-full object-cover flex-shrink-0"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-center mt-8 space-x-4">
                <button
                  onClick={prevSlide}
                  className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
                >
                  <ChevronLeft size={20} className="text-gray-600" />
                </button>

              

                <button
                  onClick={nextSlide}
                  className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
                >
                  <ChevronRight size={20} className="text-gray-600" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
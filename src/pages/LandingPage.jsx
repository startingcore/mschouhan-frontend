// // import React from 'react'
// // import HeroSection from '../components/LandingPageComponents/HeroSection'
// // import IntegratedServices from '../components/IntegratedServices'
// // import CareerSection from '../components/CareerSection'
// // import Footer from '../components/Footer'
// // import ScaleImpactSection from '../components/LandingPageComponents/ScaleImpactSection'
// // import IntegratedServices2 from '../components/IntegratedServices2'
// // import InfiniteScrollHashtag from '../components/InfiniteScrollHashtag'

// // const LandingPage = () => {
// //     return (
// //         <div>
// //             <HeroSection />
// //             <IntegratedServices />
// //             <ScaleImpactSection />
// //             <IntegratedServices2 />
// //             <CareerSection />
// //             <InfiniteScrollHashtag/>
// //             <Footer />
// //         </div>
// //     )
// // }

// // export default LandingPage;

// import React, { useState, useRef, useEffect } from 'react'
// import HeroSection from '../components/LandingPageComponents/HeroSection'
// import IntegratedServices from '../components/IntegratedServices'
// import CareerSection from '../components/CareerSection'
// import Footer from '../components/Footer'
// import ScaleImpactSection from '../components/LandingPageComponents/ScaleImpactSection'
// import IntegratedServices2 from '../components/IntegratedServices2'
// import InfiniteScrollHashtag from '../components/InfiniteScrollHashtag'
// import ServicesShowcase from '../components/ServicesShowcase'

// const LandingPage = () => {
//     const [showProjects, setShowProjects] = useState(false)
//     const [showServices, setShowServices] = useState(false)

//     const servicesRef = useRef(null) // Reference for ServicesShowcase

//     // Scroll effect when showProjects becomes true
//     useEffect(() => {
//         if (showProjects && servicesRef.current) {
//             servicesRef.current.scrollIntoView({ behavior: 'smooth' })
//         }
//     }, [showProjects])

//     return (
//         <div>
//             <HeroSection onViewProjects={() => setShowProjects(true)} />

//             {showProjects ? (
//                 <>
//                     {/* Attach ref here */}
//                     <div ref={servicesRef}>
//                         <ServicesShowcase onViewProjects={() => setShowProjects(false)} />
//                     </div>
//                     <CareerSection />
//                     <InfiniteScrollHashtag />
//                     <Footer />
//                 </>
//             ) : (
//                 <>
//                     <IntegratedServices onViewService={() => setShowServices(true)} />
//                     <ScaleImpactSection />
//                     <IntegratedServices2 onViewProjects={() => setShowProjects(true)} />
//                     <CareerSection />
//                     <InfiniteScrollHashtag />
//                     <Footer onViewProjects={() => setShowProjects(true)} />
//                 </>
//             )}
//         </div>
//     )
// }

// export default LandingPage


import React, { useState, useRef, useEffect } from 'react'
import HeroSection from '../components/LandingPageComponents/HeroSection'
import IntegratedServices from '../components/IntegratedServices'
import CareerSection from '../components/CareerSection'
import Footer from '../components/Footer'
import ScaleImpactSection from '../components/LandingPageComponents/ScaleImpactSection'
import IntegratedServices2 from '../components/IntegratedServices2'
import InfiniteScrollHashtag from '../components/InfiniteScrollHashtag'
import ServicesShowcase from '../components/ServicesShowcase'
import ServicesShowcase2 from '../components/ServiceShowcase2'

const LandingPage = () => {
    const [showProjects, setShowProjects] = useState(false)
    const [showServices, setShowServices] = useState(false)

    const servicesRef = useRef(null)

    // Scroll when project/services become visible
    useEffect(() => {
        if ((showProjects || showServices) && servicesRef.current) {
            servicesRef.current.scrollIntoView({ behavior: 'smooth' })
        }
    }, [showProjects, showServices])

    return (
        <div>
            <HeroSection onViewProjects={() => setShowProjects(true)} />

            {showProjects ? (
                <>
                    <div ref={servicesRef}>
                        <ServicesShowcase onViewProjects={() => setShowProjects(false)} />
                    </div>
                    <CareerSection />
                    <InfiniteScrollHashtag />
                    <Footer />
                </>
            ) : showServices ? (
                <>
                    <div ref={servicesRef}>
                            <ServicesShowcase2 onViewService={() => setShowServices(false)} />
                    </div>
                    <CareerSection />
                    <InfiniteScrollHashtag />
                    <Footer />
                </>
            ) : (
                <>
                    <IntegratedServices onViewService={() => setShowServices(true)} />
                    <ScaleImpactSection />
                    <IntegratedServices2 onViewProjects={() => setShowProjects(true)} />
                    <CareerSection />
                    <InfiniteScrollHashtag />
                    <Footer onViewProjects={() => setShowProjects(true)} />
                </>
            )}
        </div>
    )
}

export default LandingPage

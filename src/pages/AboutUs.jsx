import React, { useState } from 'react'
import HeroSection from '../components/AboutUsComponents/HeroSection'
import ScaleImpactSection from '../components/AboutUsComponents/ScaleImpactSection'
import Services from '../components/AboutUsComponents/Services'
import OurEvolution from '../components/AboutUsComponents/OurEvolution'
import MeetOurTeam from '../components/AboutUsComponents/MeetOurTeam'
import NotableProjects from '../components/AboutUsComponents/NotableProjects'
import Equipments from '../components/AboutUsComponents/Equipments'
import Clients from '../components/AboutUsComponents/Clients'
import CareerSection from '../components/CareerSection'
import InfiniteScrollHashtag from '../components/InfiniteScrollHashtag'
import Footer from '../components/Footer'
import ServicesShowcase from '../components/ServicesShowcase'
import IntegratedServices2 from '../components/IntegratedServices2'

const AboutUs = () => {
    const [showProjects, setShowProjects] = useState(false)

    return (
        <div>
            <HeroSection onViewProjects={() => setShowProjects(true)} />

            {showProjects ? (
                <>
                    <ServicesShowcase onViewProjects={() => setShowProjects(false)} />
                    <MeetOurTeam />
                    <IntegratedServices2 />
                    <CareerSection />
                    <InfiniteScrollHashtag />
                    <Footer />
                </>
            ):(
                <>
                    <ScaleImpactSection />
                    <Services />
                    <OurEvolution />
                    <MeetOurTeam />
                    <Equipments />
                    <Clients />
                    <IntegratedServices2 onViewProjects={() => setShowProjects(true)} />

                    <CareerSection />
                    <InfiniteScrollHashtag />
                        <Footer onViewProjects={() => setShowProjects(true)} />
                </>
            )}
            
        </div>
    )
}

export default AboutUs
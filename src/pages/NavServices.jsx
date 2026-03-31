import React, { useEffect, useState } from 'react'
import HeroSection from '../components/ViewProjectsComponents/HeroSection'
import ServicesShowcase from '../components/ServicesShowcase'
import InfiniteScrollHashtag from '../components/InfiniteScrollHashtag'
import CareerSection from '../components/CareerSection'
import Footer from '../components/Footer'
import ProjectDetailView from '../components/ViewProjectsComponents/ProjectDetailView'
import { ServicesData } from '../data/ServicesData'
import { useLocation } from "react-router-dom"

const NavServices = () => {
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const selectedTitle = params.get("title");

    const [showProjects, setShowProjects] = useState(false);


    const service = ServicesData.find((s) => s.title === selectedTitle);

    // Whenever a service is selected via URL param, force detail view
    useEffect(() => {
        if (service) {
            setShowProjects(false); // show detail when title is present
        } else {
            setShowProjects(true);  // show showcase otherwise
        }
    }, [service]);

    return (
        <div>
            <HeroSection
                project={service}   
                onViewProjects={() => setShowProjects(true)}
            />

            {service && !showProjects ? (
                // detail view
                <>
                    <ProjectDetailView project={service} /> {/* ✅ still expects project prop */}
                    <CareerSection />
                    <InfiniteScrollHashtag />
                    <Footer />
                </>
            ) : (
                // showcase view
                <>
                    <ServicesShowcase />
                    <CareerSection />
                    <InfiniteScrollHashtag />
                    <Footer />
                </>
            )}
        </div>
    )
}

export default NavServices

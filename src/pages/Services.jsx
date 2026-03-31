import React, { useEffect, useState } from 'react'
import HeroSection from '../components/ViewProjectsComponents/HeroSection'
import ServicesShowcase from '../components/ServicesShowcase'
import InfiniteScrollHashtag from '../components/InfiniteScrollHashtag'
import CareerSection from '../components/CareerSection'
import Footer from '../components/Footer'
import ServiceDetailView from '../components/ViewProjectsComponents/ServiceDetailView'
import { ServicesData } from '../data/ServicesData'
import { useLocation } from "react-router-dom"

const Services = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const selectedTitle = params.get("title");

  const [showProjects, setShowProjects] = useState(false);

  // find selected service from ServicesData
  const service = ServicesData.find((s) => s.title === selectedTitle);

  useEffect(() => {
    if (service) {
      setShowProjects(false);
    } else {
      setShowProjects(true);
    }
  }, [service]);

  return (
    <div>
      <HeroSection
        project={service ? { title: service.heading || service.title } : null}
        onViewProjects={() => setShowProjects(true)}
      />

      {service && !showProjects ? (
        <>
          <ServiceDetailView service={service} />
          <CareerSection />
          <InfiniteScrollHashtag />
          <Footer />
        </>
      ) : (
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

export default Services


import React, { useState } from 'react'
import { Facebook, Instagram, Linkedin } from 'lucide-react'
import MainLogo from '../assets/MainLogo.png'
import { useNavigate, useLocation } from "react-router-dom";
import ContactFormModal from './CreateFormModal';

const Footer = ({ onViewProjects }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isContactOpen, setIsContactOpen] = useState(false);
    const openContactModal = () => setIsContactOpen(true);
    const closeContactModal = () => setIsContactOpen(false);


    const handleViewClick = (serviceTitle) => {
        navigate(`/services?title=${encodeURIComponent(serviceTitle)}`);
    };

    const goToOurTeam = () => {
        if (location.pathname === "/aboutus") {
            // We are already on /aboutus → scroll to the section
            const el = document.getElementById("our-team");
            el?.scrollIntoView({ behavior: "smooth" });
        } else {
            // Not on /aboutus → navigate there first
            navigate("/aboutus", { state: { scrollTo: "our-team" } });
        }
    };
    const goToOurEvolution = () => {
        if (location.pathname === "/aboutus") {
            // We are already on /aboutus → scroll to the section
            const el = document.getElementById("our-evolution");
            el?.scrollIntoView({ behavior: "smooth" });
        } else {
            // Not on /aboutus → navigate there first
            navigate("/aboutus", { state: { scrollTo: "our-evolution" } });
        }
    };
    return (
        <footer className="bg-[#333333] text-gray-300 py-12 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 md:gap-40">

                    {/* Company Info Section */}
                    <div>
                        <div className="flex items-center mb-6">
                            <img src={MainLogo} alt="MS Chouhan Logo" className="h-12" />
                        </div>
                        <p className="text-sm mb-4 leading-relaxed">
                            PLANNING FOR THE FUTURE CREATES PRESENT.
                        </p>
                        <p className="text-sm">+91 982 866 2165, 9929753386</p>
                        <p className="text-sm">manoharsinghcompany2011@gmail.com</p>
                        <p className="text-sm mt-2">
                            RIICO Industrial Area Shilp Gram,<br />
                            Jaisalmer, Rajasthan 345001
                        </p>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="text-white text-lg font-semibold mb-6">Company</h4>
                        <ul className="space-y-3 text-sm">
                            <li><a onClick={() => navigate('/aboutus')} className="hover:text-white cursor-pointer">About Us</a></li>
                            <li><a onClick={goToOurTeam} className="hover:text-white cursor-pointer">Our Team</a></li>
                            <li><a onClick={goToOurEvolution} className="hover:text-white cursor-pointer">Our Journey</a></li>
                            <li><a onClick={() => navigate('/projects')} className="hover:text-white cursor-pointer">Expertise In</a></li>
                        </ul>
                    </div>

                    {/* Services Links */}
                    <div>
                        <h4 className="text-white text-lg font-semibold mb-6">Services</h4>
                        <ul className="space-y-3 text-sm">
                            <li><a onClick={() => handleViewClick('Wind Foundation')} className="hover:text-white cursor-pointer">Wind Foundation</a></li>
                            <li><a onClick={() => handleViewClick('Solar EPC')} className="hover:text-white cursor-pointer">Solar EPC</a></li>
                            <li><a onClick={() => handleViewClick('Switchyard & Substation')} className="hover:text-white cursor-pointer">Switchyard & Substation</a></li>
                            <li><a onClick={() => handleViewClick('RMC Supply')} className="hover:text-white cursor-pointer">RMC Supply</a></li>
                            <li><a onClick={() => handleViewClick('Road & Infrastructure')} className="hover:text-white cursor-pointer">Road & Infrastructure</a></li>
                            <li><a onClick={() => handleViewClick('Land & Liaisoning')} className="hover:text-white cursor-pointer">Land & Liaisoning</a></li>
                            <li><a onClick={() => handleViewClick('AC-DC Execution')} className="hover:text-white cursor-pointer">AC-DC Execution</a></li>
                            <li><a onClick={() => handleViewClick('AC-DC Supply')} className="hover:text-white cursor-pointer">AC-DC Supply</a></li>
                        </ul>
                    </div>

                    {/* Media & CSR Links */}
                    <div>
                        <h4 className="text-white text-lg font-semibold mb-6">Media & CSR</h4>
                        <ul className="space-y-3 text-sm">
                            <li><a onClick={() => navigate('/projects')} className="hover:text-white cursor-pointer">Projects</a></li>
                            <li><a onClick={() => navigate('/clients')} className="hover:text-white cursor-pointer">Clients</a></li>
                            <li><a onClick={openContactModal} className="hover:text-white cursor-pointer">Contact Us</a></li>
                        </ul>
                    </div>
                    <ContactFormModal isOpen={isContactOpen} onClose={closeContactModal} />
                </div>

                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row justify-between items-center mt-12 pt-8 border-t border-gray-700">
                    <p className="text-gray-400 text-sm mb-4 md:mb-0">
                        © 2024 MS Chouhan Infraventures Private Limited. All Rights Reserved.
                    </p>

                    <div className="flex items-center space-x-4">
                        <span className="text-gray-300 text-sm">Follow us</span>
                        <div className="flex space-x-3">
                            <a href="#" className="w-8 h-8 rounded-full border border-gray-400 flex items-center justify-center hover:bg-gray-600 transition">
                                <Facebook size={16} />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full border border-gray-400 flex items-center justify-center hover:bg-gray-600 transition">
                                <Instagram size={16} />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full border border-gray-400 flex items-center justify-center hover:bg-gray-600 transition">
                                <Linkedin size={16} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer

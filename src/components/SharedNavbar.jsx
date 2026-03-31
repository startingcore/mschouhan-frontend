import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import MainLogo from '../assets/MainLogo.png';
import ContactFormModal from './CreateFormModal';

const servicesItems = [
  'Wind Foundation',
  'Solar EPC',
  'Switchyard & Substation',
  'RMC Supply',
  'Road & Infrastructure',
  'Land & Liaisoning',
  'AC-DC Execution',
  'AC-DC Supply',
];

const SharedNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const servicesRef = useRef(null);

  // Close services dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target)) {
        setIsServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
    setIsMobileServicesOpen(false);
  }, [location.pathname]);

  const handleServiceClick = (serviceTitle) => {
    navigate(`/services?title=${encodeURIComponent(serviceTitle)}`);
    setIsServicesOpen(false);
    setIsMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  const linkClass = (path) =>
    `text-sm font-medium transition-colors duration-200 whitespace-nowrap ${isActive(path) ? 'text-[#007FBE] font-semibold' : 'text-[#212529]/70 hover:text-[#007FBE]'
    }`;

  const mobileLinkClass = (path) =>
    `block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${isActive(path)
      ? 'text-[#007FBE] bg-blue-50 font-semibold'
      : 'text-gray-700 hover:text-[#007FBE] hover:bg-gray-50'
    }`;

  return (
    <>
      <nav className="bg-white shadow-md relative z-50">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-16 xl:px-[107px]">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex-shrink-0 cursor-pointer" onClick={() => navigate('/')}>
              <img src={MainLogo} alt="MS Chouhan Logo" className="h-10 object-contain" />
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-5 xl:gap-7">
              <button onClick={() => navigate('/')} className={linkClass('/')}>Home</button>

              {/* Services Dropdown */}
              <div className="relative" ref={servicesRef}>
                <button
                  onClick={() => setIsServicesOpen((v) => !v)}
                  className={`flex items-center gap-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap ${location.pathname === '/services'
                      ? 'text-[#007FBE] font-semibold'
                      : 'text-[#212529]/70 hover:text-[#007FBE]'
                    }`}
                >
                  Services
                  <ChevronDown className={`w-4 h-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {isServicesOpen && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                    <div className="py-2">
                      {servicesItems.map((item, i) => (
                        <button
                          key={i}
                          onClick={() => handleServiceClick(item)}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-[#007FBE]"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button onClick={() => navigate('/aboutus')} className={linkClass('/aboutus')}>About Us</button>
              <button onClick={() => navigate('/projects')} className={linkClass('/projects')}>Projects</button>
              <button onClick={() => navigate('/clients')} className={linkClass('/clients')}>Clients</button>

              <button
                onClick={() => setIsContactOpen(true)}
                className="bg-[#007FBE] hover:bg-blue-500 text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg whitespace-nowrap"
              >
                Contact Us
              </button>
            </div>

            {/* Mobile hamburger */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsMenuOpen((v) => !v)}
                className="text-gray-700 hover:text-[#007FBE] focus:outline-none transition-colors"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-200 z-50">
            <div className="px-4 py-2 space-y-1">
              <button onClick={() => navigate('/')} className={mobileLinkClass('/')}>Home</button>

              {/* Mobile Services */}
              <div>
                <button
                  onClick={() => setIsMobileServicesOpen((v) => !v)}
                  className="flex items-center justify-between w-full px-3 py-2 text-base font-medium text-gray-700 hover:text-[#007FBE] hover:bg-gray-50 rounded-md"
                >
                  <span>Services</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isMobileServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {isMobileServicesOpen && (
                  <div className="ml-4 mt-1 space-y-1">
                    {servicesItems.map((item, i) => (
                      <button
                        key={i}
                        onClick={() => handleServiceClick(item)}
                        className="block w-full text-left px-3 py-2 text-sm text-gray-600 hover:text-[#007FBE] hover:bg-gray-50 rounded-md"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button onClick={() => navigate('/aboutus')} className={mobileLinkClass('/aboutus')}>About Us</button>
              <button onClick={() => navigate('/projects')} className={mobileLinkClass('/projects')}>Projects</button>
              <button onClick={() => navigate('/clients')} className={mobileLinkClass('/clients')}>Clients</button>

              <div className="pt-2 pb-3">
                <button
                  onClick={() => { setIsContactOpen(true); setIsMenuOpen(false); }}
                  className="w-full bg-[#007FBE] text-white px-8 py-3 rounded-full font-medium hover:bg-[#005a8a] transition-colors"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      <ContactFormModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
};

export default SharedNavbar;

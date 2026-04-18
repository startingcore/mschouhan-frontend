import React from 'react';
import SharedNavbar from '../components/SharedNavbar';
import Footer from '../components/Footer';

// Local logo imports from LOGO ALL assets folder (SVG)
import adaniLogo      from '../assets/LOGO ALL/ADANI RENWEBLE LOGO .svg';
import acmeLogo       from '../assets/LOGO ALL/ACME LOGO .svg';
import serentica      from '../assets/LOGO ALL/SERNTICA LOGO .svg';
import sterliteLogo   from '../assets/LOGO ALL/STERLITE POWER LOGO .svg';
import inoxLogo       from '../assets/LOGO ALL/INOX WIND LOGO .svg';
import ntpcLogo       from '../assets/LOGO ALL/NTPC.svg';
import windWorldLogo  from '../assets/LOGO ALL/WIND WORLD LOGO .svg';
import renewLogo      from '../assets/LOGO ALL/RENEW POWER .svg';
import powergridLogo  from '../assets/LOGO ALL/POWERGRID LOGO .svg';
import suzlonLogo     from '../assets/LOGO ALL/SUZLON LOGO .svg';
import bhelLogo       from '../assets/LOGO ALL/BHEL LOGO .svg';
import geLogo         from '../assets/LOGO ALL/GE POWER LOGO.svg';
import o2Logo         from '../assets/LOGO ALL/02 POWER .svg';
import tataLogo       from '../assets/LOGO ALL/TATA POWER LOGO .svg';

const clients = [
  { name: 'Adani Renewables',    sub: 'Adani Green Energy Ltd.',      logo: adaniLogo,     color: '#0072C6' },
  { name: 'ACME Solar',          sub: 'Leading Through Innovation',    logo: acmeLogo,      color: '#004B8D' },
  { name: 'Serentica',           sub: 'Renewables',                   logo: serentica,     color: '#00A99D' },
  { name: 'Sterlite Power',      sub: 'Transmission',                 logo: sterliteLogo,  color: '#1B1B1B' },
  { name: 'INOX Wind',           sub: 'Greening India',               logo: inoxLogo,      color: '#005BAA' },
  { name: 'NTPC',                sub: 'एनटीपीसी',                    logo: ntpcLogo,      color: '#004B8D' },
  { name: 'Wind World India',    sub: 'Clean Energy Forever',         logo: windWorldLogo, color: '#2E7D32' },
  { name: 'ReNew Power',         sub: 'Renewable Energy',             logo: renewLogo,     color: '#00923F' },
  { name: 'PowerGrid',           sub: 'पावरग्रिड Corporation',        logo: powergridLogo, color: '#003087' },
  { name: 'Suzlon',              sub: 'Powering a Greener Tomorrow',  logo: suzlonLogo,    color: '#E31837' },
  { name: 'BHEL',                sub: 'Bharat Heavy Electricals',     logo: bhelLogo,      color: '#003087' },
  { name: 'GE',                  sub: 'General Electric',             logo: geLogo,        color: '#0076CE' },
  { name: 'O2 Power',            sub: 'Renewable Energy',             logo: o2Logo,        color: '#5CB85C' },
  { name: 'Tata Power',          sub: 'Powering a Better Tomorrow',   logo: tataLogo,      color: '#003087' },
];

const ClientCard = ({ client }) => (
  <div className="group relative flex flex-col items-center justify-center bg-white border border-gray-200 rounded-2xl px-4 py-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden min-h-[150px]">
    {/* Top accent bar */}
    <div
      className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
      style={{ backgroundColor: client.color }}
    />

    {/* Logo image */}
    <div className="flex items-center justify-center w-28 h-16 mb-3">
      <img
        src={client.logo}
        alt={client.name}
        className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
      />
    </div>

    {/* Name */}
    <p className="text-center text-gray-800 font-bold text-sm leading-tight">{client.name}</p>
    {client.sub && (
      <p className="text-center text-gray-400 text-xs mt-0.5 leading-tight">{client.sub}</p>
    )}
  </div>
);

const Clients = () => (
  <div className="min-h-screen bg-white font-sans">
    <SharedNavbar />

    {/* Hero Banner */}
    <div className="bg-gradient-to-r from-[#007FBE] to-[#005a8a] py-14 px-6 text-center">
      <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-wide uppercase">
        Our Clients
      </h1>
      <div className="w-16 h-1 bg-white/60 mx-auto mt-4 rounded-full" />
      <p className="text-white/80 mt-4 text-lg max-w-2xl mx-auto">
        Trusted by India's leading renewable energy developers and infrastructure companies.
      </p>
    </div>

    {/* Clients Grid */}
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
        {clients.map((client, i) => (
          <ClientCard key={i} client={client} />
        ))}
      </div>
    </div>

    {/* Stats bar */}
    <div className="bg-gradient-to-r from-[#007FBE] to-[#005a8a] py-10 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
        {[
          { value: '14+',       label: 'Corporate Clients' },
          { value: '450+ Cr',   label: 'Expected Revenue FY26' },
          { value: '20+',       label: 'Years of Experience' },
          { value: 'Pan India', label: 'Project Footprint' },
        ].map((stat, i) => (
          <div key={i}>
            <p className="text-3xl md:text-4xl font-extrabold">{stat.value}</p>
            <p className="text-white/70 text-sm mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>

    <Footer />
  </div>
);

export default Clients;

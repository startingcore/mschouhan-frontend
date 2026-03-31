import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import SharedNavbar from '../components/SharedNavbar';
import Footer from '../components/Footer';

// ─── DATA ────────────────────────────────────────────────────────────────────
const landLiasoningProjects = [
  { client: 'O2 POWER', location: 'RAJASTHAN LOCATION – NIMBA, JAISALMER', details: 'LEASE AND LIASIONING 1600 ACRE 450MW' },
  { client: 'RENEW POWER', location: 'RAJASTHAN LOCATION – NIMBA, JAISALMER', details: 'LEASE AND LIASIONING 1200 ACRE 500MW' },
  { client: 'ADANI GREEN ENERGY', location: 'RAJASTHAN LOCATION – DAWADA, JAISALMER', details: 'LEASE AND LIASIONING 800 ACRE 500MW' },
  { client: 'ACME SOLAR', location: 'RAJASTHAN LOCATION – POKHRAN, JAISALMER', details: 'LEASE AND LIASIONING 800 ACRE 1200MW' },
  { client: 'INOX WIND', location: 'RAJASTHAN LOCATION – DANGRI, JAISALMER', details: 'LEASE AND LIASIONING 600 ACRE 300MW' },
  { client: 'ADANI GREEN ENERGY', location: 'RAJASTHAN LOCATION – RAMGARH, JAISALMER', details: 'LEASE AND LIASIONING 312 ACRE 565MW' },
];

const yearWiseProjects = [
  {
    year: 'YEAR 2025–2026 – CURRENT',
    amount: '450+ CR. (EXPECTED)',
    projects: [
      { client: 'ADANI GREEN ENERGY LTD', work: 'BESS– PSS09, PSS11, PSS12' },
      { client: 'ADANI GREEN ENERGY LTD', work: '320 MW EPC BAIYA RAJASTHAN' },
      { client: 'ADANI GREEN ENERGY LTD', work: 'ADANI GREEN PSS CIVIL WORK (PSS11, PSS12, PSS15, PSS18, NHPC)' },
      { client: 'ADANI GREEN ENERGY LTD', work: 'PHASE 3 WIND FOUNDATION 60NOS' },
      { client: 'ACME SOLAR', work: '320 MW EPC GUDDI RAJASTHAN' },
      { client: 'INOX WIND', work: 'EPC WIND INCLUDING LAND, LIASONING, 33KV TRANSMISSION LINE & WTG ERECTION' },
    ],
  },
  {
    year: 'YEAR 2024–2025',
    amount: '282 CR.',
    projects: [
      { client: 'ADANI GREEN ENERGY LTD', work: '442 MW EPC PROJECT KHAVDA' },
      { client: 'ADANI GREEN ENERGY LTD', work: '425 MW EPC PROJECT KHAVDA' },
      { client: 'ADANI GREEN ENERGY LTD', work: 'ADANI GREEN PSS CIVIL WORK (PSS 5, PSS10)' },
      { client: 'ADANI GREEN ENERGY LTD', work: 'PHASE 2 WIND FOUNDATION 40NOS' },
      { client: 'ADANI GREEN ENERGY LTD', work: 'BATTERY ENERGY STORAGE SYSTEM (BESS 10, BESS 5, BESS 8)' },
      { client: 'STATCOM', work: 'CRB BUILDING NIMBA' },
      { client: 'INOX WIND', work: 'EPC WIND INCLUDING LAND, LIASONING, 33KV TRANSMISSION LINE & WTG ERECTION' },
    ],
  },
  {
    year: 'YEAR 2023–2024',
    amount: '',
    projects: [
      { client: 'RENEW POWER', work: '15000 CUM RMC SUPPLY PILING, ROAD, BOUNDARY WALL WORK' },
      { client: 'ADANI GREEN ENERGY KHAVDA', work: 'SOLAR WORK (PLOT A2(125MW), PLOT S8(187.5MW), PLOT A4 (137.5MW), PLOT A5 (187.5MW))' },
      { client: 'STERLITE POWER TRANMISSION', work: '375 MW SOLAR' },
      { client: 'ADANI GREEN ENERGY RAJASTHAN', work: '500 MW EPC PROJECT BHIMSAR' },
      { client: 'ADANI GREEN ENERGY LTD', work: 'PHASE 1 WIND FOUNDATION 10NOS' },
      { client: 'ADANI GREEN ENERGY LTD', work: 'ADANI GREEN PSS CIVIL WORK (PSS 1, PSS 2, PSS 8, PSS 9)' },
    ],
  },
  {
    year: 'YEAR 2022–2023',
    amount: '',
    projects: [
      { client: 'RENEW POWER', work: '1800 CUM RMC SUPPLY PILING, ROAD, BOUNDARY WALL WORK' },
      { client: 'O2 POWER', work: 'PILING, ROAD, BOUNDARY WALL WORK' },
      { client: 'ADANI GREEN ENERGY LTD', work: '220KV-SWITCHYARD FOR 180 MW SOLAR PROJECT DEVIKOT' },
      { client: 'GE', work: '400KV SWITCHYARD FOR 1000MW TATA SOLAR PROJECT AT BIKANER' },
      { client: 'TATA SOLAR', work: '220KW SWITCHYARD AT BIKANER' },
      { client: 'ADANI GREEN ENERGY LTD', work: '4 NOS ,400KVA GIS CIVIL WORK AT RE PARK KHAVDA, BHUJ GUJRAT' },
    ],
  },
  {
    year: 'YEAR 2021–2022',
    amount: '',
    projects: [
      { client: 'RENEW POWER', work: 'PILING, ROAD, BOUNDARY WALL WORK' },
      { client: 'TATA PROJECT', work: '220 KV SWITCHYARD WITH CONTROL ROOM BUILDING' },
      { client: 'ADANI GREEN ENERGY LTD', work: '250MW SOLAR PROJECT, JAISALMER PILLING ROAD WORK' },
      { client: 'ADANI GREEN ENERGY LTD', work: '220KV-SWITCHYARD FOR 450MW SOLAR PROJECT AND 220KV SWITCHYARD FOR WIND PROJECT' },
      { client: 'NTPC', work: '150MW SOLAR PROJECT – PILING WORK, AREA LEVELING, ROAD WORK' },
    ],
  },
  {
    year: 'YEAR 2020–2021',
    amount: '',
    projects: [
      { client: 'NTPC', work: '220 KV CONTROL ROOM BUILDING – PROJECT' },
      { client: 'SB ENERGY', work: 'WIND FOUNDATION PROJECT MP' },
      { client: 'TATA PROJECT', work: '220 KV SWITCHYARD WITH CONTROL ROOM BUILDING' },
      { client: 'ADANI GREEN ENERGY LTD', work: 'PILLING, ROAD WORK' },
      { client: 'PGCIL', work: '765 KVA SWITCHYARD FOR SUBSTATION EXTENSION PACKAGES S02 FATEHGHAR & BHADLA' },
      { client: 'HRRL', work: 'CONSTRUCTION OF RAW RESERVIOR AT NACHANA, JAISALMER' },
      { client: 'ACME', work: 'RMC SUPPLY 30000 CUM' },
    ],
  },
  {
    year: 'YEAR 2019–2020',
    amount: '',
    projects: [
      { client: 'ADANI GROUP', work: '400/132 KVA POOLING STATION ALL CIVIL WORK AND ROAD WORK' },
      { client: 'PGCIL', work: '765/ 400 KV YARD, TRANSFORMER FOUNDATION, FENCING, ROAD AND DRAIN, RAIN WATER HARVESTING AND 765/ 400 KV PANEL ROOM' },
    ],
  },
  {
    year: 'YEAR 2018–2019',
    amount: '',
    projects: [
      { client: 'INOX WIND / ADANI GREEN ENERGY LTD', work: '2 MW AND 2.1 MW WTG TOWER RCC FOUNDATION, ELECTRIC YARD AND CIVIL WORKS AT GUJRAT, PROJECTS UNDER THE INOX WIND, ADANI GREEN ENERGY LTD.' },
    ],
  },
  {
    year: 'YEAR 2017–2018',
    amount: '',
    projects: [
      { client: 'INOX WIND', work: '2 MW AND 2.1 MW WTG TOWER RCC FOUNDATION, ELECTRIC YARD AND CIVIL WORKS AT GUJRAT, PROJECTS UNDER THE INOX WIND AND…' },
      { client: 'NLC INDIA LTD', work: '100 MW SOLAR PILLING WORK AT MADURAI, TAMILANADU, UNDER THE NLC INDIA LTD.' },
    ],
  },
  {
    year: 'YEAR 2016–2017',
    amount: '',
    projects: [
      { client: 'INOX WIND', work: '2 MW AND 2.1 MW WTG TOWER RCC FOUNDATION, ELECTRIC YARD AND CIVIL WORKS AT VARIOUS LOCATIONS GUJRAT, RAJASTHAN & MP PROJECTS UNDER THE INOX WIND, GRAVEL ROAD WORK ≈ 120KM' },
    ],
  },
  {
    year: 'YEAR 2015–2016',
    amount: '',
    projects: [
      { client: 'INOX WIND / SUZLON / WIND WORD INDIA LTD', work: '2 MW AND 2.1 MW WTG TOWER RCC FOUNDATION AND CIVIL WORKS AT VARIOUS LOCATIONS GUJRAT, RAJASTHAN & MP PROJECTS UNDER THE INOX WIND SUZLON & WIND WORD INDIA LTD' },
    ],
  },
  {
    year: 'YEAR 2014–2015',
    amount: '',
    projects: [
      { client: 'INOX WIND / SUZLON', work: '2 MW AND 2.1 MW WTG TOWER RCC FOUNDATION AND CIVIL WORKS AT VARIOUS LOCATIONS GUJRAT & RAJASTHAN PROJECTS UNDER THE INOX WIND & SUZLON GRAVEL ROAD WORK ≈ 48 KM' },
    ],
  },
];

const expertiseList = [
  'Renewable Energy (Solar & Wind) EPC Projects',
  'Biggest Land Aggregator Jaisalmer District',
  'Execution and Supply for AC-DC (Renewable Energy)',
  'Earth excavation and Earth Moving.',
  'AIS, GIS Sub-Station Civil Work with Building.',
  'Man Power Resources (O&M Service Provider).',
  'Construction of Roads.',
  'Pipe Line Work Excavation, Pile laying MS, DI, CI, ACHDPE.',
  'Construction of industrial building and shed work.',
  'Structural steel fabrication and erection work.',
  'Development of properties in residential sector.',
  'Construction of Government, residential, commercial and institutional building work.',
  'Dam and Canals Work Excavation, RCC.',
];

// ─── PAGE ────────────────────────────────────────────────────────────────────
const Projects = () => {
  const [activeTab, setActiveTab] = useState('yearwise');

  return (
    <div className="min-h-screen bg-white font-sans">
      <SharedNavbar />

      {/* Page Hero */}
      <div className="bg-gradient-to-r from-[#007FBE] to-[#005a8a] py-14 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-wide uppercase">Projects</h1>
        <div className="w-16 h-1 bg-white/60 mx-auto mt-4 rounded-full"></div>
        <p className="text-white/80 mt-4 text-lg max-w-2xl mx-auto">
          A comprehensive record of our work across renewable energy, infrastructure, and land development since 2006.
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="sticky top-0 z-30 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 flex gap-1 overflow-x-auto py-2">
          {[
            { key: 'yearwise', label: 'Year-wise Projects' },
            { key: 'land', label: 'Land & Liasioning' },
            { key: 'expertise', label: 'Expertise' },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeTab === tab.key
                  ? 'bg-[#007FBE] text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">

        {/* ── YEAR-WISE TABLE ── */}
        {activeTab === 'yearwise' && (
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#007FBE] mb-8 text-center uppercase">Year-wise Project History</h2>
            <div className="space-y-6">
              {yearWiseProjects.map((section, si) => (
                <div key={si} className="rounded-xl overflow-hidden shadow-md border border-gray-200">
                  {/* Year header */}
                  <div className="bg-[#007FBE] flex justify-between items-center px-6 py-3">
                    <span className="text-white font-bold text-sm md:text-base uppercase tracking-wide">{section.year}</span>
                    {section.amount && (
                      <span className="text-white/90 text-sm font-semibold">{section.amount}</span>
                    )}
                  </div>
                  {/* Project rows */}
                  <table className="w-full bg-white">
                    <tbody>
                      {section.projects.map((p, pi) => (
                        <tr key={pi} className={`border-b border-gray-100 last:border-0 ${pi % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                          <td className="px-6 py-3 text-xs md:text-sm font-semibold text-gray-800 w-2/5 align-top">{p.client}</td>
                          <td className="px-6 py-3 text-xs md:text-sm text-gray-600 align-top">{p.work}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── LAND & LIASIONING ── */}
        {activeTab === 'land' && (
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#007FBE] mb-2 text-center uppercase">Land &amp; Liasioning</h2>
            <p className="text-gray-500 text-center mb-10">Land lease and liasioning projects across Rajasthan</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {landLiasoningProjects.map((proj, i) => (
                <div key={i} className="flex items-start gap-4 bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-200">
                  <ChevronRight className="w-5 h-5 text-[#F97316] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#007FBE] text-sm uppercase tracking-wide">{proj.client}</p>
                    <p className="text-gray-600 text-xs mt-0.5">{proj.location}</p>
                    <p className="text-gray-800 text-sm font-semibold mt-1">{proj.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── EXPERTISE ── */}
        {activeTab === 'expertise' && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#007FBE] mb-2 text-center uppercase">Expertise In</h2>
            <p className="text-gray-500 text-center mb-10">Our core competencies and areas of specialisation</p>
            <div className="bg-white border border-gray-200 rounded-2xl shadow-md overflow-hidden">
              {expertiseList.map((item, i) => (
                <div key={i} className={`flex items-start gap-4 px-6 py-4 border-b border-gray-100 last:border-0 hover:bg-blue-50 transition-colors duration-150 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/60'}`}>
                  <ChevronRight className="w-5 h-5 text-[#F97316] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-800 text-sm md:text-base">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      <Footer />
    </div>
  );
};

export default Projects;

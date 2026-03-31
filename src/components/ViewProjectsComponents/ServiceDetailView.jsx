import React, { useState } from 'react';
import { MapPin, Layers, ChevronLeft, ChevronRight } from 'lucide-react';
import Windmill from '../../assets/WindMillLogo.png';
import Location from '../../assets/Location.png';
import Value from '../../assets/Value.png';

const ServiceDetailView = ({ service }) => {
  const [activeImg, setActiveImg] = useState(null);

  if (!service) {
    return <p className="text-center text-gray-500 py-20">No service found.</p>;
  }

  const images = service.images || [];

  return (
    <div className="min-h-screen bg-white">

      {/* ── Key Points Section ── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">

        {/* Tags row */}
        <div className="flex flex-wrap gap-3 mb-8">
          <span className="flex items-center gap-1.5 bg-blue-50 text-[#007FBE] text-sm font-semibold px-4 py-1.5 rounded-full">
            <img src={Windmill} alt="" className="w-4 h-4" />
            {service.sector}
          </span>
          <span className="flex items-center gap-1.5 bg-gray-100 text-gray-600 text-sm font-semibold px-4 py-1.5 rounded-full">
            <img src={Location} alt="" className="w-4 h-4" />
            {service.location}
          </span>
          <span className="flex items-center gap-1.5 bg-green-50 text-green-700 text-sm font-semibold px-4 py-1.5 rounded-full">
            <img src={Value} alt="" className="w-4 h-4" />
            {service.value}
          </span>
        </div>

        {/* Key points – matching the document bullet layout */}
        <div className="space-y-4">
          {service.keyPoints.map((point, i) => (
            <p key={i} className="text-gray-700 text-sm sm:text-base leading-relaxed text-justify">
              <strong className="font-bold text-gray-900">{point.label}:</strong>{' '}
              {point.text}
            </p>
          ))}
        </div>
      </div>

      {/* ── Image Grid (2 rows × 3 cols like the document) ── */}
      {images.length > 0 && (
        <div className="bg-gray-50 py-10 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {images.map((src, i) => (
                <div
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className="relative overflow-hidden rounded-lg shadow-md aspect-[4/3] cursor-pointer group"
                >
                  <img
                    src={src}
                    alt={`${service.title} – image ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Lightbox ── */}
      {activeImg !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setActiveImg(null)}
        >
          <button
            onClick={(e) => { e.stopPropagation(); setActiveImg((activeImg - 1 + images.length) % images.length); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <img
            src={images[activeImg]}
            alt="Preview"
            className="max-w-full max-h-[85vh] rounded-lg shadow-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={(e) => { e.stopPropagation(); setActiveImg((activeImg + 1) % images.length); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <button
            onClick={() => setActiveImg(null)}
            className="absolute top-4 right-4 text-white text-2xl font-bold bg-white/20 hover:bg-white/40 rounded-full w-10 h-10 flex items-center justify-center transition-colors"
          >
            ×
          </button>

          {/* Dot indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setActiveImg(i); }}
                className={`w-2.5 h-2.5 rounded-full transition-all ${i === activeImg ? 'bg-white scale-125' : 'bg-white/50'}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceDetailView;

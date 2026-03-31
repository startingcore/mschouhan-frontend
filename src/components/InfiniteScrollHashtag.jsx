import React from 'react';

const InfiniteScrollHashtag = () => {

    return (
        <div className="w-full bg-white py-10 overflow-hidden">
            <div className="flex animate-scroll-horizontal whitespace-nowrap">
                {/* Repeat the hashtag multiple times for seamless loop */}
                {[...Array(12)].map((_, index) => (
                    <div key={index} className="inline-flex items-center mx-8">
                        <span className="text-2xl md:text-5xl font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                            
                            <span style={{ color: '#007FBE' }}>#Sustainable</span>
                            <span style={{ color: '#56B444' }}>Energy</span>
                        </span>
                    </div>
                ))}
            </div>

            <style jsx>{`
                @keyframes scroll-horizontal {
                    0% {
                        transform: translateX(0);
                    }
                    100% {
                        transform: translateX(-50%);
                    }
                }
                .animate-scroll-horizontal {
                    animation: scroll-horizontal 30s linear infinite;
                }
                .animate-scroll-horizontal:hover {
                    animation-play-state: paused;
                }
            `}</style>
        </div>
    );
};

export default InfiniteScrollHashtag;
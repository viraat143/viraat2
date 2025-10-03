
import React from 'react';
import { SearchIcon } from '../icons';

const Hero: React.FC = () => {
    return (
        <div className="relative h-[80vh] min-h-[500px] flex items-center justify-center text-white">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute top-0 left-0 w-full h-full object-cover -z-10"
                poster="https://picsum.photos/seed/heroposter/1920/1080"
            >
                {/* Find a suitable royalty-free travel video */}
                <source src="https://assets.mixkit.co/videos/preview/mixkit-drone-shot-of-a-beautiful-river-next-to-a-road-4205-large.mp4" type="video/mp4" />
            </video>
            <div className="absolute top-0 left-0 w-full h-full bg-black/50 -z-10"></div>

            <div className="container mx-auto px-6 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">Your Journey Begins Here</h1>
                <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto drop-shadow-md">Discover unparalleled travel experiences with WanderWorld.</p>
                
                <div className="max-w-3xl mx-auto p-4 bg-white/20 backdrop-blur-md rounded-full shadow-lg">
                    <form className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                        <div className="md:col-span-4">
                            <input
                                type="text"
                                placeholder="Search Destinations, Hotels, Flights, Packages..."
                                className="w-full bg-transparent text-white placeholder-gray-200 focus:outline-none px-4 py-2"
                            />
                        </div>
                        <button
                            type="submit"
                            className="bg-sky-500 hover:bg-sky-600 transition-colors rounded-full p-3 flex items-center justify-center"
                            aria-label="Search"
                        >
                            <SearchIcon className="w-6 h-6 text-white" />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Hero;

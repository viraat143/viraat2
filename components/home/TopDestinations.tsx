
import React from 'react';
import { destinations } from '../../constants/data';
import { StarIcon } from '../icons';

const TopDestinations: React.FC = () => {
    const topDests = destinations.slice(0, 4);

    return (
        <section className="py-20">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Top Destinations</h2>
                <p className="text-center text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-12">Explore our most popular destinations, curated for an unforgettable experience.</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {topDests.map((dest, index) => (
                        <div 
                            key={dest.id} 
                            className="relative rounded-lg overflow-hidden shadow-lg group transform hover:-translate-y-2 transition-transform duration-300"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <img src={dest.image} alt={dest.name} className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-300" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                            <div className="absolute bottom-0 left-0 p-6 text-white">
                                <h3 className="text-2xl font-semibold">{dest.name}</h3>
                                <div className="flex items-center mt-2">
                                    <StarIcon className="w-5 h-5 text-yellow-400 mr-1" />
                                    <span>{dest.rating}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TopDestinations;

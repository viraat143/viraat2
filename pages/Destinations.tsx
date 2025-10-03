
import React, { useState, useMemo } from 'react';
import { destinations } from '../constants/data';
import { StarIcon } from '../components/icons';
import type { Destination } from '../types';

const DestinationCard: React.FC<{ destination: Destination }> = ({ destination }) => (
    <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
        <img src={destination.image} alt={destination.name} className="w-full h-56 object-cover" />
        <div className="p-6">
            <h3 className="text-xl font-bold mb-2">{destination.name}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{destination.description}</p>
            <div className="flex justify-between items-center">
                <div className="flex items-center">
                    <StarIcon className="w-5 h-5 text-yellow-400 mr-1" />
                    <span className="font-semibold">{destination.rating}</span>
                </div>
                <button className="px-4 py-2 text-sm bg-sky-500 text-white rounded-full hover:bg-sky-600 transition-colors">View Details</button>
            </div>
        </div>
    </div>
);

const Destinations: React.FC = () => {
    const [continentFilter, setContinentFilter] = useState('All');
    const [sortBy, setSortBy] = useState('popularity');

    const continents = ['All', ...new Set(destinations.map(d => d.continent))];

    const filteredAndSortedDestinations = useMemo(() => {
        let result = destinations;

        if (continentFilter !== 'All') {
            result = result.filter(d => d.continent === continentFilter);
        }

        if (sortBy === 'popularity') {
            result.sort((a, b) => b.rating - a.rating);
        } else if (sortBy === 'price_asc') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price_desc') {
            result.sort((a, b) => b.price - a.price);
        }

        return result;
    }, [continentFilter, sortBy]);

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-sky-500 to-emerald-500">Explore Our Destinations</h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">Find your perfect getaway from our curated list of world-class locations.</p>
            </div>
            
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 p-4 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-sm">
                <div className="flex items-center space-x-4 mb-4 md:mb-0">
                    <label htmlFor="continent" className="font-semibold">Filter by Continent:</label>
                    <select id="continent" value={continentFilter} onChange={(e) => setContinentFilter(e.target.value)} className="bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md p-2 focus:ring-sky-500 focus:border-sky-500">
                        {continents.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
                <div className="flex items-center space-x-4">
                    <label htmlFor="sort" className="font-semibold">Sort by:</label>
                     <select id="sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md p-2 focus:ring-sky-500 focus:border-sky-500">
                        <option value="popularity">Popularity</option>
                        <option value="price_asc">Price: Low to High</option>
                        <option value="price_desc">Price: High to Low</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredAndSortedDestinations.map(dest => (
                    <DestinationCard key={dest.id} destination={dest} />
                ))}
            </div>
        </div>
    );
};

export default Destinations;

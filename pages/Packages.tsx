
import React from 'react';
import { packages } from '../constants/data';
import type { Package } from '../types';

const PackageCard: React.FC<{ pkg: Package }> = ({ pkg }) => (
    <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col">
        <img src={pkg.image} alt={pkg.title} className="w-full h-56 object-cover" />
        <div className="p-6 flex-grow flex flex-col">
            <h3 className="text-2xl font-bold mb-2">{pkg.title}</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">{pkg.duration} in {pkg.destination}</p>
            <div className="mb-4">
                <h4 className="font-semibold mb-2">What's Included:</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-300">
                    {pkg.inclusions.map((item, index) => <li key={index}>{item}</li>)}
                </ul>
            </div>
            <div className="flex-grow"></div>
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
                <div>
                    <span className="text-gray-500">From</span>
                    <p className="text-3xl font-bold text-sky-500">${pkg.price}</p>
                </div>
                <button className="px-8 py-3 bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-semibold rounded-full hover:opacity-90 transition-opacity">
                    Book Now
                </button>
            </div>
        </div>
    </div>
);


const Packages: React.FC = () => {
    return (
        <div className="container mx-auto px-6 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-sunset-orange to-red-500">Our Travel Packages</h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">Crafted itineraries for a hassle-free and memorable journey.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {packages.map(pkg => (
                    <PackageCard key={pkg.id} pkg={pkg} />
                ))}
            </div>
        </div>
    );
};

export default Packages;

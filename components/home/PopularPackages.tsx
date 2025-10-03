
import React from 'react';
import { packages } from '../../constants/data';
import { MapPinIcon } from '../icons';

const PopularPackages: React.FC = () => {
    return (
        <section className="py-20 bg-gray-100 dark:bg-gray-800">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Popular Packages</h2>
                <p className="text-center text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-12">Handpicked packages by our travel experts, just for you.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {packages.map(pkg => (
                        <div key={pkg.id} className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col">
                            <img src={pkg.image} alt={pkg.title} className="w-full h-56 object-cover" />
                            <div className="p-6 flex-grow flex flex-col">
                                <h3 className="text-xl font-bold mb-2">{pkg.title}</h3>
                                <div className="flex items-center text-gray-500 dark:text-gray-400 mb-4">
                                    <MapPinIcon className="w-5 h-5 mr-2" />
                                    <span>{pkg.destination}</span>
                                </div>
                                <p className="mb-4">{pkg.duration}</p>
                                <div className="flex-grow"></div>
                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
                                    <p className="text-2xl font-bold text-sky-500">${pkg.price}</p>
                                    <button className="px-6 py-2 bg-gradient-to-r from-sky-500 to-emerald-500 text-white rounded-full hover:opacity-90 transition-opacity">Book Now</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PopularPackages;

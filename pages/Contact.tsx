
import React from 'react';
import { MapPinIcon } from '../components/icons';

const Contact: React.FC = () => {
    return (
        <div className="container mx-auto px-6 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-sunset-orange to-red-500">Get In Touch</h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">Have questions or want to plan your next trip? We're here to help!</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                    <form>
                        <div className="mb-4">
                            <label htmlFor="name" className="block text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
                            <input type="text" id="name" className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-md border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-500" />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-gray-700 dark:text-gray-300 mb-2">Email Address</label>
                            <input type="email" id="email" className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-md border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-500" />
                        </div>
                        <div className="mb-6">
                            <label htmlFor="message" className="block text-gray-700 dark:text-gray-300 mb-2">Message</label>
                            <textarea id="message" rows={5} className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-md border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-500"></textarea>
                        </div>
                        <button type="submit" className="w-full py-3 px-6 bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-semibold rounded-full hover:opacity-90 transition-opacity">
                            Send Message
                        </button>
                    </form>
                </div>
                
                <div>
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg mb-8">
                        <h3 className="text-xl font-bold mb-4">Contact Information</h3>
                        <p className="flex items-center mb-2"><MapPinIcon className="w-5 h-5 mr-3 text-sky-500"/>123 Adventure Ave, Travel City, 12345</p>
                        <p><strong>Email:</strong> info@wanderworld.com</p>
                        <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                    </div>
                    <div className="w-full h-80 bg-gray-200 dark:bg-gray-700 rounded-lg shadow-lg overflow-hidden">
                        <img src="https://picsum.photos/seed/map/1200/600" alt="Map to WanderWorld office" className="w-full h-full object-cover" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;

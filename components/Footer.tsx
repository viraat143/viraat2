
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-100 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-500 to-emerald-500 mb-4">WanderWorld</h3>
                        <p className="text-gray-600 dark:text-gray-400">Your next adventure awaits. Discover and book unique travel experiences.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link to="/about" className="hover:text-sky-500 transition-colors">About Us</Link></li>
                            <li><Link to="/contact" className="hover:text-sky-500 transition-colors">Contact</Link></li>
                            <li><Link to="/blog" className="hover:text-sky-500 transition-colors">Blog</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-lg mb-4">Destinations</h4>
                        <ul className="space-y-2">
                            <li><Link to="/destinations" className="hover:text-sky-500 transition-colors">Asia</Link></li>
                            <li><Link to="/destinations" className="hover:text-sky-500 transition-colors">Europe</Link></li>
                            <li><Link to="/destinations" className="hover:text-sky-500 transition-colors">Americas</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-lg mb-4">Connect</h4>
                        <p className="text-gray-600 dark:text-gray-400 mb-2">info@wanderworld.com</p>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">+1 (555) 123-4567</p>
                        <div className="flex space-x-4">
                           {/* Add social SVGs here */}
                        </div>
                    </div>
                </div>
                <div className="mt-12 border-t border-gray-200 dark:border-gray-700 pt-8 text-center text-gray-500 dark:text-gray-400">
                    <p>&copy; {new Date().getFullYear()} WanderWorld. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

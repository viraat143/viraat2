
import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { MenuIcon, XIcon } from './icons';

const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    
    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Destinations', path: '/destinations' },
        { name: 'Packages', path: '/packages' },
        { name: 'Blog', path: '/blog' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    const linkClass = ({ isActive }: { isActive: boolean }) =>
        `pb-1 border-b-2 transition-all duration-300 ${
        isActive
            ? 'border-sky-500 text-sky-500'
            : 'border-transparent hover:border-sky-400'
        }`;

    return (
        <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg shadow-md' : 'bg-transparent'}`}>
            <nav className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <NavLink to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-500 to-emerald-500">
                        WanderWorld
                    </NavLink>
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map(link => (
                             <NavLink key={link.name} to={link.path} className={linkClass}>
                                {link.name}
                            </NavLink>
                        ))}
                    </div>
                    <div className="flex items-center space-x-4">
                        <ThemeToggle />
                        <div className="md:hidden">
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Open menu">
                                {isMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>
                {isMenuOpen && (
                    <div className="md:hidden mt-4 bg-white dark:bg-gray-800 rounded-lg p-4 flex flex-col space-y-4">
                         {navLinks.map(link => (
                             <NavLink key={link.name} to={link.path} className={linkClass} onClick={() => setIsMenuOpen(false)}>
                                {link.name}
                            </NavLink>
                        ))}
                    </div>
                )}
            </nav>
        </header>
    );
};

export default Navbar;


import React from 'react';

const Newsletter: React.FC = () => {
    return (
        <section className="py-20">
            <div className="container mx-auto px-6">
                <div className="relative bg-gradient-to-r from-sky-500 to-emerald-500 rounded-2xl p-12 text-white overflow-hidden text-center">
                    <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-white/10 rounded-full"></div>
                    <div className="absolute -top-10 -left-10 w-32 h-32 bg-white/10 rounded-full"></div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 z-10 relative">Join Our Newsletter</h2>
                    <p className="max-w-xl mx-auto mb-8 z-10 relative">Get the latest travel deals, tips, and inspiration sent straight to your inbox.</p>
                    <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4 z-10 relative">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full px-6 py-3 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
                        />
                        <button
                            type="submit"
                            className="px-8 py-3 bg-white text-sky-600 font-semibold rounded-full hover:bg-gray-100 transition-colors"
                        >
                            Subscribe
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;

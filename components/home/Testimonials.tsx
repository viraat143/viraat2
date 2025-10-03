
import React, { useState, useEffect } from 'react';
import { testimonials } from '../../constants/data';
import { ChevronLeftIcon, ChevronRightIcon } from '../icons';

const Testimonials: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const prevSlide = () => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? testimonials.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    };

    const nextSlide = () => {
        const isLastSlide = currentIndex === testimonials.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    };

    useEffect(() => {
        const timer = setTimeout(nextSlide, 5000);
        return () => clearTimeout(timer);
    }, [currentIndex]);


    return (
        <section className="py-20 bg-white dark:bg-gray-900">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">What Our Travelers Say</h2>
                <p className="text-center text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-12">Real stories from our happy customers who experienced the world with us.</p>
                
                <div className="relative max-w-3xl mx-auto">
                    <div className="overflow-hidden">
                        <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                            {testimonials.map((testimonial) => (
                                <div key={testimonial.id} className="min-w-full text-center p-8">
                                    <img src={testimonial.avatar} alt={testimonial.name} className="w-24 h-24 rounded-full mx-auto mb-6" />
                                    <p className="text-lg italic text-gray-700 dark:text-gray-300 mb-6">"{testimonial.comment}"</p>
                                    <h4 className="font-bold text-lg">{testimonial.name}</h4>
                                    <p className="text-gray-500 dark:text-gray-400">{testimonial.location}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    <button onClick={prevSlide} className="absolute top-1/2 -translate-y-1/2 left-0 p-2 rounded-full bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-700 transition-colors shadow-md">
                        <ChevronLeftIcon className="w-6 h-6" />
                    </button>
                     <button onClick={nextSlide} className="absolute top-1/2 -translate-y-1/2 right-0 p-2 rounded-full bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-700 transition-colors shadow-md">
                        <ChevronRightIcon className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;

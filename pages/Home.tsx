
import React from 'react';
import Hero from '../components/home/Hero';
import TopDestinations from '../components/home/TopDestinations';
import PopularPackages from '../components/home/PopularPackages';
import Testimonials from '../components/home/Testimonials';
import Newsletter from '../components/home/Newsletter';

const Home: React.FC = () => {
    return (
        <div>
            <Hero />
            <TopDestinations />
            <PopularPackages />
            <Testimonials />
            <Newsletter />
        </div>
    );
};

export default Home;

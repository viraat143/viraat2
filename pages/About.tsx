
import React from 'react';
import { teamMembers, timelineEvents } from '../constants/data';

const About: React.FC = () => {
    return (
        <div className="container mx-auto px-6 py-12">
            <section className="text-center mb-20">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-sky-500 to-emerald-500">About WanderWorld</h1>
                <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">We believe travel is more than just seeing new places. It's about creating lasting memories, forging new connections, and discovering yourself along the way.</p>
            </section>
            
            <section className="mb-20">
                <h2 className="text-3xl font-bold text-center mb-12">Our Journey</h2>
                <div className="relative">
                    <div className="absolute left-1/2 -translate-x-1/2 h-full w-1 bg-gradient-to-b from-sky-300 to-emerald-300 dark:from-sky-700 dark:to-emerald-700 rounded-full"></div>
                    {timelineEvents.map((event, index) => (
                        <div key={event.id} className={`flex items-center w-full mb-8 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                            <div className="w-5/12">
                                <div className={`p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                                    <h3 className="text-xl font-bold text-sky-500">{event.year}</h3>
                                    <h4 className="text-lg font-semibold mb-2">{event.title}</h4>
                                    <p className="text-gray-600 dark:text-gray-400">{event.description}</p>
                                </div>
                            </div>
                            <div className="absolute left-1/2 -translate-x-1/2 w-6 h-6 bg-white dark:bg-gray-800 border-4 border-sky-500 rounded-full"></div>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <h2 className="text-3xl font-bold text-center mb-12">Meet the Team</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                    {teamMembers.map(member => (
                        <div key={member.id} className="text-center">
                            <img src={member.image} alt={member.name} className="w-40 h-40 rounded-full mx-auto mb-4 shadow-lg object-cover"/>
                            <h4 className="text-xl font-bold">{member.name}</h4>
                            <p className="text-sky-500">{member.role}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default About;

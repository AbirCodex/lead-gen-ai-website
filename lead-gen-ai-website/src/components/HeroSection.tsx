import React from 'react';
import AnimatedStats from './AnimatedStats';

const HeroSection: React.FC = () => {
    return (
        <section className="flex flex-col items-center justify-center bg-gradient-to-r from-blue-500 to-purple-500 text-white py-20">
            <h1 className="text-5xl font-bold mb-4">Unlock Your Business Potential</h1>
            <h2 className="text-2xl mb-8">Expert Ad Services for Immediate Results</h2>
            <AnimatedStats />
            <a href="#contact" className="mt-8 bg-white text-blue-500 font-semibold py-3 px-6 rounded-lg shadow-lg transition-transform transform hover:scale-105">
                Book Your Free Consultation
            </a>
        </section>
    );
};

export default HeroSection;
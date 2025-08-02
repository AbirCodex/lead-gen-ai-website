import React from 'react';
import CTAButton from './CTAButton';

const HeroSection: React.FC = () => {
    return (
        <section className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-blue-500 to-purple-500 text-white text-center">
            <h1 className="text-5xl font-bold mb-4">Unlock Your Potential with AI</h1>
            <p className="text-xl mb-8">Transform your business with cutting-edge AI solutions tailored for you.</p>
            <div className="flex space-x-4 mb-8">
                <div className="text-3xl font-semibold">
                    <span className="block">1000+</span>
                    <span className="text-sm">Leads Generated</span>
                </div>
                <div className="text-3xl font-semibold">
                    <span className="block">95%</span>
                    <span className="text-sm">Customer Satisfaction</span>
                </div>
            </div>
            <CTAButton text="Get Started" onClick={() => console.log('CTA Clicked')} />
        </section>
    );
};

export default HeroSection;
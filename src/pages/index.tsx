import React from 'react';
import HeroSection from '../components/HeroSection';
import AIForm from '../components/AIForm';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <HeroSection />
      <AIForm />
    </div>
  );
};

export default Home;
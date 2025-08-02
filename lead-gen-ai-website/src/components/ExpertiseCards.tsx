import React from 'react';

const expertiseData = [
    {
        title: 'Meta Ad Campaigns',
        description: 'Maximize your reach and engagement with targeted Meta advertising strategies.',
        benefit: 'Increase brand visibility and drive conversions.',
    },
    {
        title: 'Google Search & Display',
        description: 'Leverage Google’s powerful ad network to capture high-intent traffic.',
        benefit: 'Boost your online presence and attract quality leads.',
    },
    {
        title: 'E-commerce Growth',
        description: 'Optimize your online store with tailored ad solutions for e-commerce success.',
        benefit: 'Drive sales and enhance customer loyalty.',
    },
];

const ExpertiseCards: React.FC = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {expertiseData.map((expertise, index) => (
                <div key={index} className="p-6 border rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <h3 className="text-xl font-bold mb-2">{expertise.title}</h3>
                    <p className="text-gray-700 mb-4">{expertise.description}</p>
                    <p className="text-green-600 font-semibold">{expertise.benefit}</p>
                </div>
            ))}
        </div>
    );
};

export default ExpertiseCards;
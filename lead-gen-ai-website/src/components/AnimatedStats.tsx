import React from 'react';
import { motion } from 'framer-motion';

const AnimatedStats = () => {
    const stats = [
        { value: '1.2M', label: 'Revenue Generated' },
        { value: '3.5x', label: 'Average ROAS' },
        { value: '500+', label: 'Successful Campaigns' },
        { value: '95%', label: 'Client Satisfaction' },
    ];

    return (
        <div className="flex flex-wrap justify-around my-10">
            {stats.map((stat, index) => (
                <motion.div
                    key={index}
                    className="flex flex-col items-center p-5 m-2 bg-white shadow-lg rounded-lg"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                >
                    <h2 className="text-4xl font-bold text-blue-600">{stat.value}</h2>
                    <p className="text-lg text-gray-600">{stat.label}</p>
                </motion.div>
            ))}
        </div>
    );
};

export default AnimatedStats;
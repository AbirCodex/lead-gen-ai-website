import React from 'react';

const ConsultationOffer: React.FC = () => {
    return (
        <section className="bg-blue-100 p-8 rounded-lg shadow-lg text-center">
            <h2 className="text-2xl font-bold mb-4">Unlock Your Free Consultation!</h2>
            <p className="mb-6 text-lg">
                Get a personalized "Live Ad Account Audit" and a "Custom Strategy Roadmap" tailored to your business needs.
            </p>
            <div className="flex justify-center mb-4">
                <span className="text-xl font-semibold text-green-600">$500 Value</span>
            </div>
            <button className="bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition duration-300">
                Book Your Free Consultation
            </button>
        </section>
    );
};

export default ConsultationOffer;
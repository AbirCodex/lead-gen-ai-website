import React from 'react';

const caseStudiesData = [
    {
        title: "E-commerce Growth",
        problem: "Struggling with low conversion rates.",
        solution: "Implemented targeted Meta ad campaigns.",
        results: "$1.2M in revenue generated within 6 months."
    },
    {
        title: "Lead Generation Success",
        problem: "High cost per lead and low quality leads.",
        solution: "Optimized Google Search campaigns with AI-driven targeting.",
        results: "Reduced cost per lead by 50% and increased lead quality."
    },
    {
        title: "Brand Awareness Boost",
        problem: "Limited brand visibility in a competitive market.",
        solution: "Executed a comprehensive display ad strategy.",
        results: "Achieved a 3.5x ROAS and increased brand recognition."
    }
];

const CaseStudies: React.FC = () => {
    return (
        <section className="py-12 bg-gray-100">
            <div className="container mx-auto">
                <h2 className="text-3xl font-bold text-center mb-8">Case Studies</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {caseStudiesData.map((caseStudy, index) => (
                        <div key={index} className="bg-white p-6 rounded-lg shadow-lg">
                            <h3 className="text-xl font-semibold mb-2">{caseStudy.title}</h3>
                            <p className="text-gray-700 mb-4"><strong>Problem:</strong> {caseStudy.problem}</p>
                            <p className="text-gray-700 mb-4"><strong>Solution:</strong> {caseStudy.solution}</p>
                            <p className="text-gray-700 font-bold"><strong>Results:</strong> {caseStudy.results}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CaseStudies;
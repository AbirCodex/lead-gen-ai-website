export interface ConsultationOffer {
    title: string;
    description: string;
    value: number; // Monetary value of the consultation
}

export interface Testimonial {
    name: string;
    photoUrl: string;
    rating: number; // Rating out of 5
    feedback: string;
}

export interface CaseStudy {
    title: string;
    problem: string;
    solution: string;
    results: string; // Quantifiable results
}

export interface ExpertiseCard {
    title: string;
    description: string;
    iconUrl: string; // URL for an icon representing the service
}

export interface AnimatedStat {
    label: string;
    value: number | string; // Can be a number or a formatted string
    unit?: string; // Optional unit for the stat (e.g., "%", "$")
}

export interface ChatbotResponse {
    userQuery: string;
    botReply: string;
}
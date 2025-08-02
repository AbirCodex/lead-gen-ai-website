import axios from 'axios';

const AI_API_URL = 'https://api.example.com/ai'; // Replace with your actual AI API endpoint

export const fetchAIResponse = async (userQuery) => {
    try {
        const response = await axios.post(AI_API_URL, {
            query: userQuery,
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching AI response:', error);
        throw new Error('Failed to fetch AI response');
    }
};

export const processUserQuery = (query) => {
    // Basic processing logic for user queries
    return query.trim().toLowerCase();
};

export const generateChatbotResponse = (userQuery) => {
    const processedQuery = processUserQuery(userQuery);
    return fetchAIResponse(processedQuery);
};
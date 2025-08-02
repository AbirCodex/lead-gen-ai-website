export const processUserInput = (input: string): string => {
    // Process the user input for the AI chatbot
    return input.trim().toLowerCase();
};

export const generateChatbotResponse = (input: string): string => {
    // Generate a response based on user input
    const responses: { [key: string]: string } = {
        "hello": "Hi there! How can I assist you today?",
        "help": "Sure! What do you need help with?",
        "default": "I'm not sure how to respond to that. Can you please clarify?"
    };

    return responses[input] || responses["default"];
};
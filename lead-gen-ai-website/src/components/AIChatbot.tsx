import React, { useState } from 'react';

const AIChatbot: React.FC = () => {
    const [userInput, setUserInput] = useState('');
    const [chatHistory, setChatHistory] = useState<{ user: string; bot: string }[]>([]);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setUserInput(event.target.value);
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!userInput) return;

        const newChatHistory = [...chatHistory, { user: userInput, bot: '...' }];
        setChatHistory(newChatHistory);
        setUserInput('');

        // Simulate AI response
        const response = await fetch('/api/chatbot', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: userInput }),
        });

        const data = await response.json();
        const botResponse = data.reply;

        setChatHistory((prev) => {
            const lastEntry = prev.pop();
            return [...prev, { user: lastEntry.user, bot: botResponse }];
        });
    };

    return (
        <div className="fixed bottom-4 right-4 w-80 bg-white shadow-lg rounded-lg p-4">
            <h2 className="text-lg font-bold">Chat with Us!</h2>
            <div className="overflow-y-auto h-60 mb-4">
                {chatHistory.map((chat, index) => (
                    <div key={index} className="mb-2">
                        <div className="font-semibold">You:</div>
                        <div>{chat.user}</div>
                        <div className="font-semibold">Bot:</div>
                        <div>{chat.bot}</div>
                    </div>
                ))}
            </div>
            <form onSubmit={handleSubmit} className="flex">
                <input
                    type="text"
                    value={userInput}
                    onChange={handleInputChange}
                    placeholder="Ask me anything..."
                    className="flex-grow border rounded-l-lg p-2"
                />
                <button type="submit" className="bg-blue-500 text-white rounded-r-lg p-2">
                    Send
                </button>
            </form>
        </div>
    );
};

export default AIChatbot;
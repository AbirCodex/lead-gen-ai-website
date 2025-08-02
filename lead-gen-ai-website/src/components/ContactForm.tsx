import React, { useState } from 'react';

const ContactForm: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        // Simulate an API call
        try {
            // Here you would typically send the data to your backend
            await new Promise((resolve) => setTimeout(resolve, 1000));
            setSuccess(true);
            setName('');
            setEmail('');
            setMessage('');
        } catch (err) {
            setError('There was an error submitting the form. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="contact-form">
            <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
            {success && <p className="text-green-500 mb-4">Thank you for your message!</p>}
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="border p-2 w-full"
                />
                <input
                    type="email"
                    placeholder="Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="border p-2 w-full"
                />
                <textarea
                    placeholder="Your Message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    className="border p-2 w-full"
                />
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`bg-blue-500 text-white p-2 w-full ${isSubmitting ? 'opacity-50' : ''}`}
                >
                    {isSubmitting ? 'Submitting...' : 'Send Message'}
                </button>
            </form>
        </div>
    );
};

export default ContactForm;
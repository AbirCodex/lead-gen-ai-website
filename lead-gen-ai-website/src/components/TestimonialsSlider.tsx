import React from 'react';
import Slider from 'react-slick';

const testimonials = [
    {
        name: 'John Doe',
        photo: '/images/john-doe.jpg',
        rating: 5,
        feedback: 'The team provided exceptional service and helped us achieve our goals quickly!'
    },
    {
        name: 'Jane Smith',
        photo: '/images/jane-smith.jpg',
        rating: 4.5,
        feedback: 'Great experience! The results exceeded our expectations.'
    },
    {
        name: 'Alice Johnson',
        photo: '/images/alice-johnson.jpg',
        rating: 5,
        feedback: 'Highly recommend! Their expertise made a significant difference in our campaigns.'
    },
    {
        name: 'Bob Brown',
        photo: '/images/bob-brown.jpg',
        rating: 4,
        feedback: 'Professional and results-driven. We saw immediate improvements.'
    }
];

const TestimonialsSlider = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
    };

    return (
        <div className="testimonials-slider">
            <h2 className="text-center text-2xl font-bold mb-4">What Our Clients Say</h2>
            <Slider {...settings}>
                {testimonials.map((testimonial, index) => (
                    <div key={index} className="testimonial-item text-center p-4">
                        <img src={testimonial.photo} alt={testimonial.name} className="rounded-full w-24 h-24 mx-auto mb-2" />
                        <h3 className="font-semibold">{testimonial.name}</h3>
                        <div className="flex justify-center mb-2">
                            {Array.from({ length: testimonial.rating }, (_, i) => (
                                <span key={i} className="text-yellow-500">★</span>
                            ))}
                        </div>
                        <p className="text-gray-600">{testimonial.feedback}</p>
                    </div>
                ))}
            </Slider>
        </div>
    );
};

export default TestimonialsSlider;
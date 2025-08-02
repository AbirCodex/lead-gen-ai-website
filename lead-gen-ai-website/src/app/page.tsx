import HeroSection from '../components/HeroSection';
import AIChatbot from '../components/AIChatbot';
import AnimatedStats from '../components/AnimatedStats';
import ExpertiseCards from '../components/ExpertiseCards';
import CaseStudies from '../components/CaseStudies';
import TestimonialsSlider from '../components/TestimonialsSlider';
import ConsultationOffer from '../components/ConsultationOffer';
import ContactForm from '../components/ContactForm';

const HomePage = () => {
    return (
        <main>
            <HeroSection />
            <AnimatedStats />
            <ExpertiseCards />
            <CaseStudies />
            <TestimonialsSlider />
            <ConsultationOffer />
            <ContactForm />
            <AIChatbot />
        </main>
    );
};

export default HomePage;
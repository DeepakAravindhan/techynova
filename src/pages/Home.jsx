import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import Portfolio from '../components/Portfolio';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import SEO from '../components/SEO';

const Home = () => {
    return (
        <div style={{ overflowX: 'hidden' }}>
            <SEO title="Home" description="Welcome to TECHYNOVA. We build digital experiences that scale your business." />
            <Hero />
            <Services />
            <WhyChooseUs />
            <Portfolio />
            <Process />
            <Testimonials />
            <Contact />
        </div>
    );
};

export default Home;

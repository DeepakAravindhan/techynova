import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import Contact from '../components/Contact'; // Reusing the component
import { motion } from 'framer-motion';
import SEO from '../components/SEO';

const ContactPage = () => {
    return (
        <div style={{ paddingTop: '80px' }}>
            <SEO title="Contact Us" description="Get in touch with TECHYNOVA for your next digital project." />
            <SectionWrapper id="contact-hero">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{ textAlign: 'center', marginBottom: '2rem' }}
                >
                    <h1 className="gradient-text" style={{ fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Get In Touch</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
                        We'd love to hear from you. Whether you have a question about our services, pricing, or just want to say hello.
                    </p>
                </motion.div>
            </SectionWrapper>

            {/* Reusing the Contact component */}
            <Contact />
        </div>
    );
};

export default ContactPage;

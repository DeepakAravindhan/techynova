import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import Services from '../components/Services';
import Pricing from '../components/Pricing';
import FAQ from '../components/FAQ';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';

const ServicesPage = () => {
    return (
        <div style={{ paddingTop: '80px' }}>
            <SEO title="Services" description="Explore our premium digital services including Web Development, App Development, and SEO." />
            {/* <SectionWrapper id="services-hero">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{ textAlign: 'center', marginBottom: '2rem' }}
                >
                    <h1 className="gradient-text" style={{ fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Our Services</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
                        Comprehensive digital solutions tailored to your business needs. From concept to deployment, we handle it all.
                    </p>
                </motion.div>
            </SectionWrapper> */}

            <Services />

            <Pricing />

            <FAQ />

            <SectionWrapper>
                <div className="glass" style={{ padding: '3rem', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>Need a Custom Solution?</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        We specialize in building custom software tailored to your specific requirements.
                    </p>
                    <button style={{
                        padding: '1rem 2rem',
                        background: 'var(--primary)',
                        color: '#000',
                        fontWeight: 'bold',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '1.1rem'
                    }}>
                        Contact Us for a Custom Quote
                    </button>
                </div>
            </SectionWrapper>
        </div>
    );
};

export default ServicesPage;

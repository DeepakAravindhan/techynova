import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import Portfolio from '../components/Portfolio'; // Reusing the component
import { motion } from 'framer-motion';
import SEO from '../components/SEO';

const PortfolioPage = () => {
    return (
        <div style={{ paddingTop: '80px' }}>
            <SEO title="Portfolio" description="Check out our latest projects and success stories." />
            <SectionWrapper id="portfolio-hero">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{ textAlign: 'center', marginBottom: '2rem' }}
                >
                    <h1 className="gradient-text" style={{ fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Our Work</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
                        Explore our portfolio of cutting-edge digital projects. We take pride in delivering excellence for every client.
                    </p>
                </motion.div>
            </SectionWrapper>

            {/* Reusing the Portfolio component */}
            <Portfolio />

            <SectionWrapper>
                <div className="glass" style={{ padding: '3rem', borderRadius: 'var(--radius-lg)', textAlign: 'center', marginTop: '2rem' }}>
                    <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>Have a Project in Mind?</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        Let's collaborate to bring your vision to life.
                    </p>
                    {/* We can link to contact page or just show a button */}
                    <a href="/contact" style={{
                        display: 'inline-block',
                        padding: '1rem 2rem',
                        background: 'var(--primary)',
                        color: '#000',
                        fontWeight: 'bold',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '1.1rem'
                    }}>
                        Start Your Project
                    </a>
                </div>
            </SectionWrapper>
        </div>
    );
};

export default PortfolioPage;

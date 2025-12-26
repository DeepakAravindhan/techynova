import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';

const About = () => {
    return (
        <div style={{ paddingTop: '80px' }}>
            <SEO title="About Us" description="Learn about TECHYNOVA's mission, vision, and the team behind the innovation." />
            <SectionWrapper id="about-hero">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{ textAlign: 'center', marginBottom: '4rem' }}
                >
                    <h1 className="gradient-text" style={{ fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Who We Are</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
                        TECHYNOVA is a forward-thinking digital agency dedicated to transforming businesses through technology.
                        We believe in the power of innovation to solve complex problems and create meaningful experiences.
                    </p>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', marginBottom: '6rem' }}>
                    <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-md)' }}>
                        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem', color: 'var(--primary)' }}>Our Mission</h2>
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
                            To empower businesses with cutting-edge digital solutions that drive growth, efficiency, and user engagement.
                            We strive to be the catalyst for your digital transformation.
                        </p>
                    </div>
                    <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-md)' }}>
                        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem', color: 'var(--secondary)' }}>Our Vision</h2>
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
                            To be a global leader in digital innovation, recognized for our commitment to quality, creativity, and
                            technical excellence. We envision a future where technology seamlessly enhances human potential.
                        </p>
                    </div>
                </div>

                <div style={{ textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '3rem' }}>Meet The Team</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                        {[1, 2, 3].map((item) => (
                            <div key={item} className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-md)' }}>
                                <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', margin: '0 auto 1.5rem' }} />
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Team Member {item}</h3>
                                <p style={{ color: 'var(--text-muted)' }}>Senior Developer</p>
                            </div>
                        ))}
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
};

export default About;

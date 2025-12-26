import React from 'react';
import SectionWrapper from './SectionWrapper';
import { motion } from 'framer-motion';
import Button from './Button';

const projects = [
    {
        title: 'Neon E-Commerce',
        category: 'Web Development',
        image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80',
        desc: 'A futuristic shopping platform with real-time inventory and AI recommendations.'
    },
    {
        title: 'FinTech Dashboard',
        category: 'UI/UX Design',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
        desc: 'Comprehensive financial analytics dashboard for a leading banking startup.'
    },
    {
        title: 'HealthTrack App',
        category: 'Mobile App',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
        desc: 'Cross-platform mobile application for tracking fitness and health metrics.'
    }
];

const Portfolio = () => {
    return (
        <SectionWrapper id="portfolio">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '4rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h2 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Our Recent Work</h2>
                    <p style={{ color: 'var(--text-muted)', maxWidth: '500px' }}>
                        Check out some of our latest projects that showcase our expertise and design philosophy.
                    </p>
                </div>
                <Button variant="outline">View All Projects</Button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -10 }}
                        className="glass"
                        style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', transition: 'all 0.3s ease' }}
                    >
                        <div style={{ height: '250px', overflow: 'hidden' }}>
                            <img
                                src={project.image}
                                alt={project.title}
                                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                                onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                            />
                        </div>
                        <div style={{ padding: '2rem' }}>
                            <span style={{ color: 'var(--primary)', fontSize: '0.9rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                {project.category}
                            </span>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0.5rem 0 1rem' }}>{project.title}</h3>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{project.desc}</p>
                            <a href="#" style={{ color: '#fff', textDecoration: 'underline', textUnderlineOffset: '4px' }}>View Case Study</a>
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Portfolio;

import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
    {
        name: 'Sarah Johnson',
        role: 'CEO, TechStart',
        quote: 'TECHYNOVA transformed our digital presence. Their attention to detail and innovative approach is unmatched.',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80'
    },
    {
        name: 'Michael Chen',
        role: 'Founder, InnovateX',
        quote: 'The team delivered a scalable solution that exceeded our expectations. Highly recommended for any serious startup.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80'
    },
    {
        name: 'Emily Davis',
        role: 'Marketing Director, GrowthCo',
        quote: 'Professional, fast, and creative. The new website has significantly increased our conversion rates.',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80'
    }
];

const Testimonials = () => {
    return (
        <SectionWrapper id="testimonials">
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h2 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Client Stories</h2>
                <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                    Hear from the visionaries we've had the privilege to work with.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {testimonials.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="glass"
                        style={{ padding: '2rem', borderRadius: 'var(--radius-md)', position: 'relative' }}
                    >
                        <Quote size={40} color="var(--primary)" style={{ opacity: 0.3, marginBottom: '1rem' }} />
                        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2rem', fontStyle: 'italic' }}>"{item.quote}"</p>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <img
                                src={item.image}
                                alt={item.name}
                                style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--primary)' }}
                            />
                            <div>
                                <h4 style={{ fontWeight: '600', fontSize: '1rem' }}>{item.name}</h4>
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item.role}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Testimonials;

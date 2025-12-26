import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Search, PenTool, Code, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
    { icon: Search, title: 'Discover', desc: 'We analyze your requirements and market to define the best strategy.' },
    { icon: PenTool, title: 'Design', desc: 'We create intuitive and stunning designs that align with your brand.' },
    { icon: Code, title: 'Develop', desc: 'Our experts build robust, scalable solutions using cutting-edge tech.' },
    { icon: Rocket, title: 'Deploy', desc: 'We launch your product and provide ongoing support for growth.' }
];

const Process = () => {
    return (
        <SectionWrapper id="process">
            <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                <h2 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Our Process</h2>
                <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                    A streamlined workflow designed to deliver excellence at every stage.
                </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem', position: 'relative' }}>
                {/* Connecting Line (Desktop) */}
                <div className="process-line" style={{
                    position: 'absolute',
                    top: '50px',
                    left: '50px',
                    right: '50px',
                    height: '2px',
                    background: 'linear-gradient(to right, var(--primary), var(--secondary))',
                    zIndex: -1,
                    opacity: 0.3
                }} />

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            style={{ textAlign: 'center', position: 'relative' }}
                        >
                            <div style={{
                                width: '100px',
                                height: '100px',
                                background: 'var(--bg-dark)',
                                border: '2px solid var(--primary)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 2rem',
                                boxShadow: '0 0 20px rgba(0, 243, 255, 0.2)'
                            }}
                                className="animate-pulse-glow"
                            >
                                <step.icon size={40} color="var(--primary)" />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>{step.title}</h3>
                            <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{step.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
            <style>{`
        @media (max-width: 768px) {
          .process-line { display: none; }
        }
      `}</style>
        </SectionWrapper>
    );
};

export default Process;

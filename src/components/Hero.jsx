import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden',
            paddingTop: '80px'
        }}>
            {/* Background Elements */}
            <div className="blob" style={{
                top: '-20%',
                right: '-10%',
                width: '600px',
                height: '600px',
                background: 'radial-gradient(circle, var(--primary) 0%, transparent 70%)',
            }} />
            <div className="blob" style={{
                bottom: '-10%',
                left: '-10%',
                width: '500px',
                height: '500px',
                background: 'radial-gradient(circle, var(--secondary) 0%, transparent 70%)',
                animationDelay: '2s'
            }} />

            <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        style={{
                            display: 'inline-block',
                            padding: '0.5rem 1rem',
                            background: 'rgba(0, 243, 255, 0.1)',
                            border: '1px solid rgba(0, 243, 255, 0.2)',
                            borderRadius: '50px',
                            color: 'var(--primary)',
                            fontWeight: '600',
                            marginBottom: '1.5rem',
                            fontSize: '0.9rem'
                        }}
                    >
                        🚀 Elevate Your Digital Presence
                    </motion.div>

                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                        lineHeight: '1.1',
                        marginBottom: '1.5rem',
                        fontWeight: '800'
                    }}>
                        We Build Digital Experiences That <span className="gradient-text">Scale Your Business.</span>
                    </h1>

                    <p style={{
                        fontSize: '1.2rem',
                        color: 'var(--text-muted)',
                        marginBottom: '2.5rem',
                        maxWidth: '500px',
                        lineHeight: '1.6'
                    }}>
                        Transforming ideas into high-performance websites and applications.
                        Ultra-modern design meets robust engineering.
                    </p>

                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <Button variant="primary" className="animate-pulse-glow">
                            Get a Quote <ArrowRight size={18} />
                        </Button>
                        <Button variant="secondary">
                            View Our Work
                        </Button>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}
                    className="hero-visual animate-float"
                >
                    {/* Abstract Tech Visual */}
                    <div style={{
                        width: '100%',
                        height: '400px',
                        background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))',
                        backdropFilter: 'blur(20px)',
                        borderRadius: '24px',
                        border: '1px solid var(--glass-border)',
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.2)'
                    }}>
                        <div style={{
                            width: '80%',
                            height: '80%',
                            background: 'conic-gradient(from 0deg at 50% 50%, var(--primary), var(--secondary), var(--primary))',
                            borderRadius: '50%',
                            filter: 'blur(60px)',
                            opacity: 0.3,
                            position: 'absolute'
                        }} />
                        <div style={{ zIndex: 1, textAlign: 'center' }}>
                            <div style={{ fontSize: '5rem', fontWeight: 'bold', color: 'rgba(255,255,255,0.1)' }}>TECH</div>
                            <div className="gradient-text" style={{ fontSize: '5rem', fontWeight: 'bold' }}>NOVA</div>
                        </div>
                    </div>
                </motion.div>
            </div>

            <style>{`
        @media (max-width: 968px) {
          .container { grid-template-columns: 1fr !important; text-align: center; }
          .hero-visual { display: none !important; }
          p { margin: 0 auto 2.5rem !important; }
          div[style*="flex"] { justify-content: center; }
        }
      `}</style>
        </section>
    );
};

export default Hero;

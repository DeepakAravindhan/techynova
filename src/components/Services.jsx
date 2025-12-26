import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Code, Smartphone, ShoppingCart, Server, Palette, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
    {
        icon: Code,
        title: 'Website Development',
        desc: 'High-performance, responsive websites built with modern technologies like React and Next.js.',
        color: '#00f3ff'
    },
    {
        icon: Smartphone,
        title: 'Mobile App Development',
        desc: 'Native and cross-platform mobile applications for iOS and Android using React Native.',
        color: '#bc13fe'
    },
    {
        icon: ShoppingCart,
        title: 'Ecommerce Development',
        desc: 'Scalable online stores with secure payment gateways and seamless user experience.',
        color: '#ff0055'
    },
    {
        icon: Palette,
        title: 'UI/UX Design',
        desc: 'User-centric design with premium aesthetics, wireframing, and interactive prototypes.',
        color: '#ffaa00'
    },
    {
        icon: Server,
        title: 'Web Hosting',
        desc: 'Secure and fast hosting solutions to ensure your website is always online and performing.',
        color: '#00ff88'
    },
    {
        icon: Wrench,
        title: 'Maintenance & Support',
        desc: 'Ongoing updates, bug fixes, and technical support to keep your digital assets running smoothly.',
        color: '#00aaff'
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 }
    }
};

const Services = () => {
    return (
        <SectionWrapper id="services">
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h2 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Our Services</h2>
                <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                    We offer a full range of digital services to help your business grow and succeed in the modern era.
                </p>
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}
            >
                {services.map((service, index) => (
                    <motion.div
                        key={index}
                        variants={itemVariants}
                        className="glass glass-hover"
                        style={{
                            padding: '2rem',
                            borderRadius: 'var(--radius-md)',
                            cursor: 'pointer',
                            position: 'relative',
                            overflow: 'hidden'
                        }}
                    >
                        <div style={{
                            width: '60px',
                            height: '60px',
                            background: `rgba(${parseInt(service.color.slice(1, 3), 16)}, ${parseInt(service.color.slice(3, 5), 16)}, ${parseInt(service.color.slice(5, 7), 16)}, 0.1)`,
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '1.5rem',
                            color: service.color,
                            border: `1px solid ${service.color}40`
                        }}>
                            <service.icon size={32} />
                        </div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>{service.title}</h3>
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{service.desc}</p>

                        {/* Hover Glow Effect */}
                        <div style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: `radial-gradient(circle at top right, ${service.color}20, transparent 40%)`,
                            pointerEvents: 'none'
                        }} />
                    </motion.div>
                ))}
            </motion.div>
        </SectionWrapper>
    );
};

export default Services;

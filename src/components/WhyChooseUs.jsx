import React from 'react';
import SectionWrapper from './SectionWrapper';
import { CheckCircle, Zap, Shield, Users, Clock, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
    { icon: Zap, title: 'Fast Delivery', desc: 'We value your time. Our agile process ensures rapid deployment without compromising quality.' },
    { icon: CheckCircle, title: 'Custom Design', desc: 'No templates. We create unique, tailored designs that reflect your brand identity.' },
    { icon: Shield, title: 'Scalable Systems', desc: 'Built for growth. Our solutions handle increased traffic and data effortlessly.' },
    { icon: Clock, title: 'Ongoing Support', desc: 'We don’t just leave you after launch. We provide continuous maintenance and updates.' },
    { icon: DollarSign, title: 'Transparent Pricing', desc: 'No hidden fees. Clear, upfront pricing packages to suit your budget.' },
    { icon: Users, title: 'Expert Developers', desc: 'A team of seasoned professionals dedicated to your project’s success.' }
];

const WhyChooseUs = () => {
    return (
        <SectionWrapper id="why-choose-us" className="glass">
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h2 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Why Choose TECHYNOVA</h2>
                <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                    We combine creativity with technical expertise to deliver exceptional results.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}
                    >
                        <div style={{
                            background: 'rgba(255,255,255,0.05)',
                            padding: '1rem',
                            borderRadius: '50%',
                            color: 'var(--primary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <feature.icon size={24} />
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '0.5rem' }}>{feature.title}</h3>
                            <p style={{ color: 'var(--text-muted)', lineHeight: '1.5', fontSize: '0.95rem' }}>{feature.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default WhyChooseUs;

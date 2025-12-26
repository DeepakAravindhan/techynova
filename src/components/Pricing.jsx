import React from 'react';
import SectionWrapper from './SectionWrapper';
import Button from './Button';
import { Check, X } from 'lucide-react';
import { motion } from 'framer-motion';

const websitePlans = [
    {
        name: 'Basic Website',
        price: '₹7,999',
        desc: 'Perfect for startups, personal brands, or small businesses wanting a clean online presence.',
        features: [
            '4-5 Pages Website',
            'Responsive Design',
            'Basic Contact Form',
            'SEO Friendly'
        ],
        notIncluded: [],
        color: '#00f3ff',
        popular: false,
        buttonText: 'Get Started'
    },
    {
        name: 'Business Website',
        price: '₹14,999',
        desc: 'Best for growing companies that need a modern, fast, and professional website.',
        features: [
            '6-10 Pages',
            'Advanced Contact Forms',
            'Gallery / Services Page',
            'Hosting & Deployment',
            'Admin Dashboard (Basic)'
        ],
        notIncluded: [],
        color: '#bc13fe',
        popular: true,
        buttonText: 'Choose Plan'
    },
    {
        name: 'E-Commerce Website',
        price: '₹24,999',
        desc: 'Build a scalable online store with payment integration and full backend system.',
        features: [
            'Product Management',
            'Cart + Checkout Flow',
            'Payment Gateway (Razorpay/Stripe)',
            'Admin Dashboard',
            'Email Notifications'
        ],
        notIncluded: [],
        color: '#00f3ff',
        popular: false,
        buttonText: 'Start Selling'
    }
];

const hostingPlans = [
    {
        name: 'Basic Hosting',
        price: '₹999 / year',
        desc: 'Good for portfolio',
        features: [
            'Free SSL',
            '24/7 support'
        ],
        color: '#00f3ff'
    },
    {
        name: 'Business Hosting',
        price: '₹1,999 / year',
        desc: 'Best for business sites',
        features: [
            'High speed',
            'Daily backups'
        ],
        color: '#bc13fe'
    },
    {
        name: 'Premium Hosting',
        price: '₹2,999 / year',
        desc: 'Perfect for e-commerce',
        features: [
            'Maximum performance',
            'Priority support'
        ],
        color: '#00f3ff'
    }
];

const advancedBusinessPlans = [
    {
        name: 'Startup Booster',
        price: '₹19,999',
        desc: 'Ideal for new businesses who need branding and a strong online presence.',
        features: [
            'Logo + Branding',
            '6-8 Page Website',
            'Mobile Friendly',
            'Basic SEO Setup',
            '1 Month Free Support'
        ],
        notIncluded: [],
        color: '#00f3ff',
        popular: false,
        buttonText: 'Choose Startup Plan'
    },
    {
        name: 'Business Plus',
        price: '₹34,999',
        desc: 'Best for established companies needing a customized website with extra features.',
        features: [
            'Custom Website Design',
            'Service Pages + Contact Forms',
            'Basic Admin Panel',
            'Fast Loading Optimization',
            'Priority Support'
        ],
        notIncluded: [],
        color: '#bc13fe',
        popular: true,
        buttonText: 'Choose Business Plus'
    },
    {
        name: 'Maintenance Plan',
        price: '₹3,999 / month',
        desc: 'Keep your website secure, updated and running smoothly every month.',
        features: [
            'Monthly Updates',
            'Content Changes',
            'Speed Optimization',
            'Bug Fixes',
            'Backup & Security Check'
        ],
        notIncluded: [],
        color: '#00f3ff',
        popular: false,
        buttonText: 'Subscribe'
    }
];

const PricingCard = ({ plan, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        className="glass glass-hover"
        style={{
            padding: '2.5rem',
            borderRadius: 'var(--radius-lg)',
            position: 'relative',
            border: plan.popular ? `1px solid ${plan.color}` : '1px solid var(--glass-border)',
            transform: plan.popular ? 'scale(1.05)' : 'scale(1)',
            zIndex: plan.popular ? 2 : 1,
            background: plan.popular ? 'rgba(188, 19, 254, 0.1)' : 'rgba(255, 255, 255, 0.03)'
        }}
    >
        {plan.popular && (
            <div style={{
                position: 'absolute',
                top: '-15px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: plan.color,
                color: '#fff',
                padding: '0.5rem 1.5rem',
                borderRadius: '20px',
                fontSize: '0.9rem',
                fontWeight: 'bold',
                boxShadow: `0 5px 15px ${plan.color}40`
            }}>
                Most Popular
            </div>
        )}

        <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{plan.name}</h3>
        <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem', color: plan.color }}>
            <span style={{ fontSize: '1rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.2rem' }}>Starts @</span>
            {plan.price}
        </div>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.95rem', minHeight: '3rem' }}>{plan.desc}</p>

        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
            {plan.features.map((feature, i) => (
                <li key={i} style={{ display: 'flex', gap: '0.8rem', alignItems: 'center', fontSize: '0.95rem' }}>
                    <Check size={18} color={plan.color} />
                    <span>{feature}</span>
                </li>
            ))}
        </ul>

        {plan.buttonText && (
            <Button
                variant={plan.popular ? 'primary' : 'outline'}
                style={{ width: '100%', borderColor: plan.popular ? 'none' : plan.color, color: plan.popular ? '#fff' : '#fff' }}
            >
                {plan.buttonText}
            </Button>
        )}
    </motion.div>
);

const Pricing = () => {
    return (
        <SectionWrapper id="pricing">
            {/* Website Plans */}
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h2 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Choose Your Business Plan</h2>
                <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                    Affordable pricing designed for startups, small businesses, and enterprises.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'start', marginBottom: '6rem' }}>
                {websitePlans.map((plan, index) => (
                    <PricingCard key={index} plan={plan} index={index} />
                ))}
            </div>

            {/* Hosting Plans */}
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h2 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Hosting Plans</h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'start', marginBottom: '6rem' }}>
                {hostingPlans.map((plan, index) => (
                    <PricingCard key={index} plan={plan} index={index} />
                ))}
            </div>

            {/* Advanced Business Plans */}
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h2 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Advanced Business Plans</h2>
                <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                    Flexible, high-quality solutions for growing businesses.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'start' }}>
                {advancedBusinessPlans.map((plan, index) => (
                    <PricingCard key={index} plan={plan} index={index} />
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Pricing;

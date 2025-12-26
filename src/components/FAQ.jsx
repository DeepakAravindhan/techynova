import React, { useState } from 'react';
import SectionWrapper from './SectionWrapper';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
    {
        question: "How long does it take to build a website?",
        answer: "The timeline depends on the complexity of the project. A basic website typically takes 1-2 weeks, while a custom business website may take 3-4 weeks. E-commerce platforms usually require 4-6 weeks."
    },
    {
        question: "Do you provide hosting and domain services?",
        answer: "Yes, we offer reliable hosting plans and can assist you with domain registration. Our hosting packages include SSL certificates, daily backups, and 24/7 support."
    },
    {
        question: "Will my website be mobile-friendly?",
        answer: "Absolutely! All our websites are designed with a 'mobile-first' approach, ensuring they look and function perfectly on smartphones, tablets, and desktops."
    },
    {
        question: "What is your payment process?",
        answer: "We typically require a 50% deposit to start the project, with the remaining 50% due upon completion and your final approval before launch."
    },
    {
        question: "Can you redesign my existing website?",
        answer: "Yes, we can modernize your existing website with a fresh design, improved performance, and better SEO, while keeping your content intact."
    },
    {
        question: "Do you offer support after the project is completed?",
        answer: "Yes, we provide 1 month of free support with all our plans. We also offer dedicated maintenance packages for ongoing updates, security checks, and content changes."
    }
];

const FAQItem = ({ question, answer, isOpen, onClick }) => {
    return (
        <motion.div
            initial={false}
            className="glass"
            style={{
                marginBottom: '1rem',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                border: isOpen ? '1px solid var(--primary)' : '1px solid var(--glass-border)'
            }}
        >
            <button
                onClick={onClick}
                style={{
                    width: '100%',
                    padding: '1.5rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: 'transparent',
                    color: '#fff',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '1.1rem',
                    fontWeight: '600'
                }}
            >
                <span>{question}</span>
                {isOpen ? <ChevronUp size={20} color="var(--primary)" /> : <ChevronDown size={20} color="var(--text-muted)" />}
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div style={{ padding: '0 1.5rem 1.5rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                            {answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <SectionWrapper id="faq">
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h2 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Frequently Asked Questions</h2>
                <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                    Got questions? We've got answers. Here are some common queries about our services.
                </p>
            </div>

            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                {faqs.map((faq, index) => (
                    <FAQItem
                        key={index}
                        question={faq.question}
                        answer={faq.answer}
                        isOpen={openIndex === index}
                        onClick={() => toggleFAQ(index)}
                    />
                ))}
            </div>
        </SectionWrapper>
    );
};

export default FAQ;

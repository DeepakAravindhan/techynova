import React from 'react';
import SectionWrapper from './SectionWrapper';
import Button from './Button';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <SectionWrapper id="contact">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>

                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="gradient-text" style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Let's Build Something Amazing</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '3rem', lineHeight: '1.6' }}>
                        Ready to start your project? Contact us today for a free consultation and quote.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', color: 'var(--primary)' }}>
                                <Mail size={24} />
                            </div>
                            <div>
                                <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.2rem' }}>Email Us</h4>
                                <p style={{ color: 'var(--text-muted)' }}>hello@techynova.com</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', color: 'var(--secondary)' }}>
                                <Phone size={24} />
                            </div>
                            <div>
                                <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.2rem' }}>Call Us</h4>
                                <p style={{ color: 'var(--text-muted)' }}>+1 (555) 123-4567</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', color: '#ff0055' }}>
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.2rem' }}>Visit Us</h4>
                                <p style={{ color: 'var(--text-muted)' }}>123 Tech Street, Innovation City</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="glass"
                    style={{ padding: '3rem', borderRadius: 'var(--radius-lg)' }}
                >
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Name</label>
                            <input
                                type="text"
                                placeholder="John Doe"
                                style={{
                                    width: '100%',
                                    padding: '1rem',
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid var(--glass-border)',
                                    borderRadius: 'var(--radius-sm)',
                                    color: '#fff',
                                    outline: 'none'
                                }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Email</label>
                            <input
                                type="email"
                                placeholder="john@example.com"
                                style={{
                                    width: '100%',
                                    padding: '1rem',
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid var(--glass-border)',
                                    borderRadius: 'var(--radius-sm)',
                                    color: '#fff',
                                    outline: 'none'
                                }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Interested Plan</label>
                            <select
                                style={{
                                    width: '100%',
                                    padding: '1rem',
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid var(--glass-border)',
                                    borderRadius: 'var(--radius-sm)',
                                    color: '#fff',
                                    outline: 'none',
                                    cursor: 'pointer'
                                }}
                            >
                                <option value="" style={{ background: '#000' }}>Select a Plan (Optional)</option>
                                <optgroup label="Website Plans" style={{ background: '#000' }}>
                                    <option value="Basic Website">Basic Website (₹7,999)</option>
                                    <option value="Business Website">Business Website (₹14,999)</option>
                                    <option value="E-Commerce Website">E-Commerce Website (₹24,999)</option>
                                </optgroup>
                                <optgroup label="Hosting Plans" style={{ background: '#000' }}>
                                    <option value="Basic Hosting">Basic Hosting (₹999/yr)</option>
                                    <option value="Business Hosting">Business Hosting (₹1,999/yr)</option>
                                    <option value="Premium Hosting">Premium Hosting (₹2,999/yr)</option>
                                </optgroup>
                                <optgroup label="Advanced Business Plans" style={{ background: '#000' }}>
                                    <option value="Startup Booster">Startup Booster (₹19,999)</option>
                                    <option value="Business Plus">Business Plus (₹34,999)</option>
                                    <option value="Maintenance Plan">Maintenance Plan (₹3,999/mo)</option>
                                </optgroup>
                            </select>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Message</label>
                            <textarea
                                rows="4"
                                placeholder="Tell us about your project..."
                                style={{
                                    width: '100%',
                                    padding: '1rem',
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid var(--glass-border)',
                                    borderRadius: 'var(--radius-sm)',
                                    color: '#fff',
                                    outline: 'none',
                                    resize: 'none'
                                }}
                            />
                        </div>
                        <Button variant="primary" style={{ width: '100%', marginTop: '1rem' }}>
                            Send Message <Send size={18} />
                        </Button>
                    </form>
                </motion.div>
            </div>
        </SectionWrapper>
    );
};

export default Contact;

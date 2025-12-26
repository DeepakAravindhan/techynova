import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{ background: '#020205', borderTop: '1px solid var(--glass-border)', padding: '4rem 0 2rem' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>

                    {/* Brand Info */}
                    <div>
                        <h2 className="gradient-text" style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1rem' }}>TECHYNOVA</h2>
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                            We build digital experiences that scale your business. Premium web development and design solutions.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                                <a key={index} href="#" style={{ color: 'var(--text-muted)', transition: 'color 0.3s' }} className="social-icon">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '1.5rem' }}>Quick Links</h3>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            {['Home', 'Services', 'Portfolio', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link to={item === 'Why Choose Us' ? '/#why-choose-us' : item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`} style={{ color: 'var(--text-muted)', transition: 'color 0.3s' }} className="footer-link">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '1.5rem' }}>Services</h3>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            {['Web Development', 'App Development', 'UI/UX Design', 'Ecommerce', 'SEO Optimization'].map((item) => (
                                <li key={item}>
                                    <Link to="/services" style={{ color: 'var(--text-muted)', transition: 'color 0.3s' }} className="footer-link">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '1.5rem' }}>Contact Us</h3>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <li style={{ display: 'flex', gap: '0.8rem', color: 'var(--text-muted)' }}>
                                <Mail size={20} color="var(--primary)" />
                                <span>hello@techynova.com</span>
                            </li>
                            <li style={{ display: 'flex', gap: '0.8rem', color: 'var(--text-muted)' }}>
                                <Phone size={20} color="var(--primary)" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li style={{ display: 'flex', gap: '0.8rem', color: 'var(--text-muted)' }}>
                                <MapPin size={20} color="var(--primary)" />
                                <span>123 Tech Street, Innovation City</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    <p>&copy; {new Date().getFullYear()} TECHYNOVA. All rights reserved.</p>
                </div>
            </div>
            <style>{`
        .social-icon:hover { color: var(--primary) !important; }
        .footer-link:hover { color: var(--primary) !important; padding-left: 5px; }
      `}</style>
        </footer>
    );
};

export default Footer;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: 'Portfolio', path: '/portfolio' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300`}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                transition: 'all 0.3s ease',
                padding: scrolled ? '1rem 0' : '1.5rem 0',
                background: scrolled ? 'var(--bg-card)' : 'transparent',
                backdropFilter: scrolled ? 'blur(10px)' : 'none',
                borderBottom: scrolled ? '1px solid var(--glass-border)' : 'none',
            }}
        >
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ fontSize: '1.8rem', fontWeight: 'bold', letterSpacing: '-0.5px' }} className="gradient-text">
                    TECHYNOVA
                </Link>

                {/* Desktop Menu */}
                <div className="desktop-menu-container">
                    <ul style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <Link
                                    to={link.path}
                                    style={{ color: 'var(--text-main)', fontWeight: '500', transition: 'color 0.3s' }}
                                    onMouseOver={(e) => (e.target.style.color = 'var(--primary)')}
                                    onMouseOut={(e) => (e.target.style.color = 'var(--text-main)')}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div style={{ marginLeft: '2rem' }}>
                        <Button variant="primary">Get a Quote</Button>
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <div className="mobile-toggle">
                    <button onClick={() => setIsOpen(!isOpen)} style={{ color: 'white' }}>
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        style={{
                            position: 'absolute',
                            top: '100%',
                            left: 0,
                            right: 0,
                            background: 'var(--bg-dark)',
                            padding: '2rem',
                            borderBottom: '1px solid var(--glass-border)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1.5rem',
                            alignItems: 'center',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                        }}
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                style={{ fontSize: '1.2rem', fontWeight: '500' }}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Button variant="primary" onClick={() => setIsOpen(false)}>
                            Get a Quote
                        </Button>
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
                .desktop-menu-container {
                  display: flex;
                  align-items: center;
                }
                .mobile-toggle {
                  display: none;
                }

                @media (max-width: 768px) {
                  .desktop-menu-container {
                    display: none;
                  }
                  .mobile-toggle {
                    display: block;
                  }
                }
              `}</style>
        </nav>
    );
};

export default Navbar;

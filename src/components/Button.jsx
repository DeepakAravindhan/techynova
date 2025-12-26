import React from 'react';
import { motion } from 'framer-motion';
import '../index.css';

const Button = ({ children, variant = 'primary', onClick, className = '', ...props }) => {
    const baseStyles = {
        padding: '0.8rem 1.5rem',
        borderRadius: 'var(--radius-md)',
        fontWeight: '600',
        fontSize: '1rem',
        transition: 'all 0.3s ease',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        cursor: 'pointer',
    };

    const variants = {
        primary: {
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            color: '#fff',
            boxShadow: '0 4px 15px rgba(0, 243, 255, 0.3)',
            border: 'none',
        },
        secondary: {
            background: 'rgba(255, 255, 255, 0.1)',
            color: '#fff',
            border: '1px solid var(--glass-border)',
            backdropFilter: 'blur(10px)',
        },
        ghost: {
            background: 'transparent',
            color: 'var(--primary)',
            border: 'none',
        },
        outline: {
            background: 'transparent',
            color: '#fff',
            border: '1px solid var(--primary)',
        }
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{ ...baseStyles, ...variants[variant] }}
            className={className}
            onClick={onClick}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;

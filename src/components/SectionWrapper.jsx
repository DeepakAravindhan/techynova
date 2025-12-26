import React from 'react';

const SectionWrapper = ({ children, id, className = '' }) => {
    return (
        <section id={id} className={`section ${className}`} style={{ position: 'relative', overflow: 'hidden' }}>
            <div className="container">
                {children}
            </div>
        </section>
    );
};

export default SectionWrapper;

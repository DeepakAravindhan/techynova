import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords }) => {
    const siteTitle = 'TECHYNOVA | Premium Digital Agency';
    const defaultDescription = 'We build digital experiences that scale your business. Web development, mobile apps, and custom software solutions.';
    const defaultKeywords = 'web development, app development, ui/ux design, tech agency, software company';

    return (
        <Helmet>
            <title>{title ? `${title} | TECHYNOVA` : siteTitle}</title>
            <meta name="description" content={description || defaultDescription} />
            <meta name="keywords" content={keywords || defaultKeywords} />
            <meta property="og:title" content={title ? `${title} | TECHYNOVA` : siteTitle} />
            <meta property="og:description" content={description || defaultDescription} />
            <meta property="og:type" content="website" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title ? `${title} | TECHYNOVA` : siteTitle} />
            <meta name="twitter:description" content={description || defaultDescription} />
        </Helmet>
    );
};

export default SEO;

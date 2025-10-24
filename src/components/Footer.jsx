import React from 'react';

const Footer = () => {

    const currentYear = new Date().getFullYear()
    return (
        <div>
            <p>{currentYear}</p>
        </div>
    );
};

export default Footer;
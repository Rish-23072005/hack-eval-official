import React from 'react';
import logoImg from '../assets/logo-3d.png';

const Logo = ({ className, size = 40 }) => {
    return (
        <div className={className} style={{ width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img
                src={logoImg}
                alt="HackEval Logo"
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 0 10px rgba(37, 99, 235, 0.3))'
                }}
            />
        </div>
    );
};

export default Logo;

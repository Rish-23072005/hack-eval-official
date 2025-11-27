import React from 'react';
import { motion } from 'framer-motion';
import './Hero3D.css';
import Character3D from './Character3D';

const Hero3D = () => {
    return (
        <div className="hero-3d-container">
            {/* Central 3D Character with subtle rotation */}
            <motion.div
                className="character-3d-wrapper"
                initial={{ opacity: 0, scale: 0.5, rotateY: -180 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            >
                <Character3D />
            </motion.div>

            {/* Tagline - AI-Powered Hackathon Evaluation Platform */}
            <motion.div
                className="hero-tagline"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.8 }}
            >
                <p className="tagline-text">AI-Powered Hackathon Evaluation Platform</p>
            </motion.div>

            {/* Presenting text */}
            <motion.div
                className="presenting-text"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 0.8 }}
            >
                <span className="codora-name">codora.ai</span>
                <span className="presents">presents</span>
            </motion.div>
        </div>
    );
};

export default Hero3D;

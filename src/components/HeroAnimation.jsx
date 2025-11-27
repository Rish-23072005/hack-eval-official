import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './HeroAnimation.css';
import Character3D from './Character3D';

const HeroAnimation = () => {
    const title = 'HackEval';
    const [showDots, setShowDots] = useState(true);
    const [displayedText, setDisplayedText] = useState('');
    const [charIndex, setCharIndex] = useState(0);
    const [showCharacter, setShowCharacter] = useState(false);

    // Switch from dot animation to typing after 2.5 seconds
    useEffect(() => {
        const timer = setTimeout(() => setShowDots(false), 2500);
        return () => clearTimeout(timer);
    }, []);

    // Typing effect and trigger character display when done
    useEffect(() => {
        if (!showDots && charIndex < title.length) {
            const timeout = setTimeout(() => {
                setDisplayedText((prev) => prev + title[charIndex]);
                setCharIndex((i) => i + 1);
            }, 120);
            return () => clearTimeout(timeout);
        } else if (!showDots && charIndex === title.length) {
            const timer = setTimeout(() => setShowCharacter(true), 500);
            return () => clearTimeout(timer);
        }
    }, [showDots, charIndex, title]);

    return (
        <div className="hero-animation-container">
            {showDots ? (
                <div className="dot-animation">
                    {[...Array(8)].map((_, i) => (
                        <div key={i} className="dot" style={{ animationDelay: `${i * 0.1}s` }} />
                    ))}
                </div>
            ) : (
                <>
                    <motion.div
                        className="title-typing"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="hero-title">{displayedText}</h1>
                        <p className="hero-subtitle">AI-Powered Hackathon Evaluation Platform</p>
                    </motion.div>
                    {showCharacter && (
                        <div className="character-section" style={{ marginTop: '2rem' }}>
                            <Character3D />
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default HeroAnimation;

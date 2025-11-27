import React from 'react';
import { motion } from 'framer-motion';
import { Play, CheckCircle, Sparkles } from 'lucide-react';
import './Demo.css';

const Demo = () => {
    const features = [
        "AI-powered evaluation in action",
        "Real-time scoring dashboard",
        "Judge collaboration interface",
        "Team submission workflow",
        "Analytics and reporting"
    ];

    // Smooth scroll function
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div className="demo-page" id="demo">
            <section className="section demo-hero">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        style={{ textAlign: 'center', marginBottom: '4rem' }}
                    >
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(37, 99, 235, 0.1)', padding: '0.5rem 1rem', borderRadius: '50px', marginBottom: '1.5rem' }}>
                            <Sparkles size={16} color="#2563eb" />
                            <span style={{ color: '#2563eb', fontWeight: '600', fontSize: '0.9rem' }}>Interactive Demo</span>
                        </div>
                        <h1 className="section-title">See HackEval in Action</h1>
                        <p className="section-subtitle">Watch how we transform hackathon evaluation</p>
                        <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem' }}>
                            Discover how HackEval's AI-powered platform streamlines the entire evaluation process, from submission to final results.
                        </p>
                    </motion.div>

                    <motion.div
                        className="video-container"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="video-wrapper">
                            {/* Video Placeholder */}
                            <div className="video-placeholder">
                                <div className="video-bg"></div>

                                <motion.button
                                    className="play-button"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => alert("Playing Demo Video...")}
                                >
                                    <Play size={40} fill="white" color="white" style={{ marginLeft: '4px' }} />
                                </motion.button>

                                <div className="video-info">
                                    <h3>Complete Platform Walkthrough</h3>
                                    <p>Duration: 2:45 • Full HD Quality</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="demo-features"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <h3 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '1.5rem' }}>What You'll See in This Demo</h3>
                        <div className="features-list">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    className="feature-item-demo"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5 + index * 0.1 }}
                                >
                                    <CheckCircle size={20} color="#10b981" />
                                    <span>{feature}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        className="demo-cta"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                    >

                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Demo;

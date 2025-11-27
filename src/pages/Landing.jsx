import React from 'react';
import { motion } from 'framer-motion';
import { Play, CheckCircle, Users, BarChart, Shield, Zap, Code, FileText, Layers, Monitor, Star, Cpu, Globe, ArrowRight, Sparkles } from 'lucide-react';
import Hero3D from '../components/Hero3D';
import './Landing.css';
import ParticleTitle from '../components/ParticleTitle';

const Landing = () => {
    const fadeInUp = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };

    // Smooth scroll function
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div className="landing-page" id="home">

            {/* Hero Section with 3D Animation */}

            <section className="hero">
                <div className="hero-bg-blob blob-1"></div>
                <div className="hero-bg-blob blob-2"></div>


                <div className="container">
                    {/* Particle Title - HackEval */}
                    <motion.div
                        className="particle-title-wrapper"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                    >
                        <ParticleTitle />
                    </motion.div>

                    {/* 3D Codora Logo Animation */}
                    <motion.div
                        className="hero-3d-wrapper"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.3 }}
                    >
                        <Hero3D />
                    </motion.div>

                    {/* Information Section */}
                    <motion.div
                        className="hero-info-grid"
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                        style={{ marginTop: '3rem' }}
                    >
                        <motion.div className="info-card" variants={fadeInUp}>
                            <div className="info-icon">
                                <Sparkles size={24} />
                            </div>
                            <h3>Fair & Unbiased</h3>
                            <p>AI + Human hybrid scoring eliminates subjective bias and ensures transparent evaluation</p>
                        </motion.div>

                        <motion.div className="info-card" variants={fadeInUp}>
                            <div className="info-icon">
                                <Zap size={24} />
                            </div>
                            <h3>70% Faster</h3>
                            <p>Automated evaluation saves time, delivering results in minutes instead of hours</p>
                        </motion.div>

                        <motion.div className="info-card" variants={fadeInUp}>
                            <div className="info-icon">
                                <BarChart size={24} />
                            </div>
                            <h3>Scalable</h3>
                            <p>Handle 100+ teams effortlessly with real-time leaderboards and analytics</p>
                        </motion.div>

                        <motion.div className="info-card" variants={fadeInUp}>
                            <div className="info-icon">
                                <Shield size={24} />
                            </div>
                            <h3>Secure & Reliable</h3>
                            <p>Enterprise-grade security with plagiarism detection and audit trails</p>
                        </motion.div>
                    </motion.div>

                    {/* CTA Buttons */}
                    <motion.div
                        className="hero-actions"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2, duration: 0.6 }}
                        style={{ marginTop: '3rem', justifyContent: 'center' }}
                    >
                        <motion.button
                            className="btn btn-primary"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => scrollToSection('demo')}
                        >
                            <Play size={20} style={{ marginRight: '10px', display: 'inline-block', verticalAlign: 'middle' }} /> Watch Demo
                        </motion.button>
                        <motion.button
                            className="btn btn-outline"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => scrollToSection('pricing')}
                        >
                            View Pricing <ArrowRight size={18} style={{ marginLeft: '8px', display: 'inline-block', verticalAlign: 'middle' }} />
                        </motion.button>
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features section" style={{ background: 'var(--bg-secondary)' }}>
                <div className="container">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeInUp}
                        style={{ textAlign: 'center' }}
                    >
                        <h2 className="section-title">Powerful Features</h2>
                        <p className="section-subtitle">Everything you need for perfect evaluation</p>
                    </motion.div>

                    <motion.div
                        className="grid-4"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={staggerContainer}
                    >
                        {[
                            { icon: <FileText />, title: "PPT Analysis", desc: "AI agents evaluate presentation quality, design, and content structure" },
                            { icon: <Code />, title: "Code Review", desc: "GitHub integration for automated code quality and plagiarism detection" },
                            { icon: <Users />, title: "Team Management", desc: "Collaborative panels for teams, judges, and administrators" },
                            { icon: <Monitor />, title: "Live Dashboard", desc: "Real-time leaderboards with comprehensive analytics and insights" }
                        ].map((item, index) => (
                            <motion.div
                                className="glass-card feature-card"
                                variants={fadeInUp}
                                key={index}
                                whileHover={{ y: -15, transition: { duration: 0.3 } }}
                            >
                                <div className="icon-box">{item.icon}</div>
                                <h3>{item.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', marginTop: '0.8rem', fontSize: '0.95rem' }}>{item.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Workflow Section */}
            <section className="workflow section">
                <div className="container">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                        style={{ textAlign: 'center' }}
                    >
                        <h2 className="section-title">How It Works</h2>
                        <p className="section-subtitle">Simple 5-step process</p>
                    </motion.div>

                    <motion.div
                        className="workflow-steps"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                    >
                        {[
                            { title: "Submit", desc: "Teams upload projects via secure API", icon: <FileText /> },
                            { title: "Analyze", desc: "AI evaluates code and presentations", icon: <Cpu /> },
                            { title: "Review", desc: "Judges add expert insights", icon: <Users /> },
                            { title: "Aggregate", desc: "Hybrid scoring combines all inputs", icon: <BarChart /> },
                            { title: "Results", desc: "Live leaderboard updates instantly", icon: <Monitor /> }
                        ].map((step, index) => (
                            <motion.div className="step-card" variants={fadeInUp} key={index}>
                                <div className="step-number">{index + 1}</div>
                                <div className="step-icon">{step.icon}</div>
                                <h3>{step.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', marginTop: '0.8rem' }}>{step.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats section" style={{ background: 'linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)', color: 'white' }}>
                <div className="container">
                    <div className="stats-grid">
                        <motion.div
                            className="stat-item"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                        >
                            <div className="stat-number">70%</div>
                            <div className="stat-label">Time Saved</div>
                        </motion.div>
                        <motion.div
                            className="stat-item"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            <div className="stat-number">99.9%</div>
                            <div className="stat-label">Accuracy</div>
                        </motion.div>
                        <motion.div
                            className="stat-item"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className="stat-number">100+</div>
                            <div className="stat-label">Teams Supported</div>
                        </motion.div>
                        <motion.div
                            className="stat-item"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                        >
                            <div className="stat-number">24/7</div>
                            <div className="stat-label">Support</div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA Section
            <section className="section" style={{ textAlign: 'center', background: 'white' }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="section-title">Ready to Transform Your Hackathon?</h2>
                        <p className="section-subtitle" style={{ marginBottom: '2rem' }}>Join the future of evaluation today</p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                            <button className="btn btn-primary" onClick={() => scrollToSection('pricing')}>Get Started</button>
                            <button className="btn btn-outline" onClick={() => scrollToSection('connect')}>Contact Sales</button>
                        </div>
                    </motion.div>
                </div>
            </section> */}
        </div>
    );
};

export default Landing;

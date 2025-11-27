import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import './Connect.css';

const Connect = () => {
    return (
        <div className="connect-page section" id="connect">
            <div className="container">
                <motion.div
                    className="connect-hero"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="section-title">Get in Touch</h1>
                    <p className="section-subtitle">We'd love to hear from you</p>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
                        Have questions about HackEval? Want to schedule a demo? Our team is here to help you transform your hackathon evaluation process.
                    </p>
                </motion.div>

                <div className="connect-content">
                    <motion.div
                        className="glass-card connect-form-card"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <form className="connect-form" onSubmit={(e) => { e.preventDefault(); alert('Thank you! We will get back to you soon.'); }}>
                            <div className="form-group">
                                <label>Full Name *</label>
                                <input type="text" placeholder="John Doe" required />
                            </div>
                            <div className="form-group">
                                <label>Email Address *</label>
                                <input type="email" placeholder="john@example.com" required />
                            </div>
                            <div className="form-group">
                                <label>Organization</label>
                                <input type="text" placeholder="Your University/Company" />
                            </div>
                            <div className="form-group">
                                <label>Message *</label>
                                <textarea placeholder="Tell us about your hackathon and how we can help..." rows="6" required></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
                        </form>
                    </motion.div>

                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <div className="contact-card">
                            <div className="contact-icon">
                                <Mail size={24} />
                            </div>
                            <h3>Email Us</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>support@hackeval.com</p>
                        </div>

                        <div className="contact-card">
                            <div className="contact-icon">
                                <Phone size={24} />
                            </div>
                            <h3>Call Us</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>+1 (555) 123-4567</p>
                        </div>

                        <div className="contact-card">
                            <div className="contact-icon">
                                <MapPin size={24} />
                            </div>
                            <h3>Visit Us</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>San Francisco, CA</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Connect;

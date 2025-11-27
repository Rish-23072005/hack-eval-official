import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, FileText, Code, Users, Layers, Monitor, Star, Zap } from 'lucide-react';
import './Pricing.css';

const Pricing = () => {
    const plans = [
        {
            title: "Presentation Only",
            subtitle: "Perfect for pitch-focused events",
            priceTiers: [
                { quantity: "200 PPT", price: "₹2,999", perUnit: "₹15 per PPT" },
                { quantity: "500 PPT", price: "₹6,999", perUnit: "₹14 per PPT" },
                { quantity: "800 PPT", price: "₹10,799", perUnit: "₹13 per PPT" }
            ],
            features: [
                { name: "PPT Analysis Agents", icon: <FileText size={18} />, included: true },
                { name: "Design & Layout Scoring", icon: <CheckCircle size={18} />, included: true },
                { name: "Content Structure Review", icon: <CheckCircle size={18} />, included: true },
                { name: "Basic Analytics", icon: <CheckCircle size={18} />, included: true },
                { name: "Email Support", icon: <CheckCircle size={18} />, included: true }
            ],
            recommended: false,
            color: "#06b6d4"
        },
        {
            title: "Code Only",
            subtitle: "For development-focused hackathons",
            priceTiers: [
                { quantity: "200 Repo", price: "₹1,999", perUnit: "₹10 per GitHub (without compilation)" },
                { quantity: "200 Repo", price: "₹3,999", perUnit: "₹20 per GitHub (with compilation)" }
            ],
            features: [
                { name: "Github Integration", icon: <Code size={18} />, included: true },
                { name: "Code Quality Analysis", icon: <CheckCircle size={18} />, included: true },
                { name: "Plagiarism Detection", icon: <CheckCircle size={18} />, included: true },
                { name: "Security Scanning", icon: <CheckCircle size={18} />, included: true },
                { name: "Priority Email Support", icon: <CheckCircle size={18} />, included: true }
            ],
            recommended: false,
            color: "#8b5cf6"
        },
        {
            title: "Basic Bundle",
            subtitle: "Essential AI evaluation tools",
            price: "₹7,900",
            features: [
                { name: "PPT Analysis Agents", icon: <FileText size={18} />, included: true },
                { name: "Github Agents", icon: <Code size={18} />, included: true },
                { name: "Combined Scoring", icon: <CheckCircle size={18} />, included: true },
                { name: "Standard Analytics", icon: <CheckCircle size={18} />, included: true },
                { name: "Email Support", icon: <CheckCircle size={18} />, included: true }
            ],
            recommended: false,
            color: "#2563eb"
        },
        {
            title: "Ultimate Suite",
            subtitle: "Complete evaluation platform",
            price: "₹15,900",
            features: [
                { name: "PPT Analysis Agents", icon: <FileText size={18} />, included: true },
                { name: "Github Agents", icon: <Code size={18} />, included: true },
                { name: "Team Management Panel", icon: <Users size={18} />, included: true },
                { name: "Judge Collaboration Panel", icon: <Layers size={18} />, included: true },
                { name: "Admin Dashboard", icon: <Monitor size={18} />, included: true },
                { name: "Advanced Analytics", icon: <Zap size={18} />, included: true },
                { name: "Priority Support 24/7", icon: <Star size={18} />, included: true },
                { name: "Custom Integrations", icon: <CheckCircle size={18} />, included: true }
            ],
            recommended: true,
            color: "#2563eb"
        },
        {
            title: "Panel Only",
            subtitle: "Management & collaboration tools",
            price: "₹11,900",
            features: [
                { name: "Team Panel", icon: <Users size={18} />, included: true },
                { name: "Judge Panel", icon: <Layers size={18} />, included: true },
                { name: "Admin Panel", icon: <Monitor size={18} />, included: true },
                { name: "User Management", icon: <CheckCircle size={18} />, included: true },
                { name: "Real-time Collaboration", icon: <CheckCircle size={18} />, included: true },
                { name: "Priority Support", icon: <CheckCircle size={18} />, included: true }
            ],
            recommended: false,
            color: "#10b981"
        }
    ];

    // Smooth scroll function
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div className="pricing-page" id="pricing">
            <section className="section pricing-hero">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        style={{ textAlign: 'center', marginBottom: '4rem' }}
                    >
                        <h1 className="section-title">Simple, Transparent Pricing</h1>
                        <p className="section-subtitle">Choose the perfect plan for your hackathon</p>
                        <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem' }}>
                            All plans include secure API access, real-time leaderboards, and comprehensive audit trails. No hidden fees.
                        </p>
                    </motion.div>

                    <div className="pricing-grid-enhanced">
                        {plans.map((plan, index) => (
                            <motion.div
                                key={index}
                                className={`pricing-card-enhanced ${plan.recommended ? 'featured' : ''}`}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -10 }}
                            >
                                {plan.recommended && (
                                    <div className="recommended-badge">
                                        <Star size={14} fill="white" /> Most Popular
                                    </div>
                                )}

                                <div className="pricing-header">
                                    <h3 className="pricing-title">{plan.title}</h3>
                                    <p className="pricing-subtitle">{plan.subtitle}</p>
                                    {plan.priceTiers ? (
                                        <div className="pricing-tiers">
                                            <div className="pricing-starting">Starting from {plan.priceTiers[0].price}</div>
                                            {plan.priceTiers.map((tier, idx) => (
                                                <div key={idx} className="pricing-tier-item">
                                                    <span className="tier-quantity">{tier.quantity}</span>
                                                    <span className="tier-price">{tier.price}</span>
                                                    <span className="tier-per-unit">{tier.perUnit}</span>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="pricing-price">
                                            {plan.price}
                                            {plan.pricePerUnit ? (
                                                <span className="pricing-period">{plan.pricePerUnit}</span>
                                            ) : (
                                                <span className="pricing-period">/event</span>
                                            )}
                                        </div>
                                    )}
                                </div>

                                <ul className="pricing-features-enhanced">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className={feature.included ? 'included' : 'not-included'}>
                                            <span className="feature-icon" style={{ color: plan.color }}>
                                                {feature.icon}
                                            </span>
                                            <span className="feature-name">{feature.name}</span>
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    className={`btn ${plan.recommended ? 'btn-primary' : 'btn-outline'}`}
                                    style={{ width: '100%', marginTop: 'auto' }}
                                >
                                    Get Started
                                </button>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        className="pricing-faq"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                    >
                        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Need a custom plan?</h2>
                        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                            For enterprise hackathons with 500+ teams or custom requirements, contact our sales team.
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <button className="btn btn-outline" onClick={() => scrollToSection('connect')}>Contact Sales</button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Pricing;

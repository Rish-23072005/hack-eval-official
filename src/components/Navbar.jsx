import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    // Smooth scroll function
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setIsOpen(false);
        }
    };

    // Track active section on scroll
    useEffect(() => {
        const handleScroll = () => {
            const sections = ['home', 'demo', 'pricing', 'connect'];
            const scrollPosition = window.scrollY + 100;

            for (let i = sections.length - 1; i >= 0; i--) {
                const section = document.getElementById(sections[i]);
                if (section && section.offsetTop <= scrollPosition) {
                    setActiveSection(sections[i]);
                    break;
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Check on mount

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isActive = (sectionId) => (activeSection === sectionId ? 'active' : '');

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <a href="#home" className="navbar-logo" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>
                    <Logo size={32} />
                    <span>Hack<span className="gradient-text">Eval</span></span>
                </a>

                <div className="navbar-desktop">
                    <a href="#demo" className={`nav-link ${isActive('demo')}`} onClick={(e) => { e.preventDefault(); scrollToSection('demo'); }}>Demo</a>
                    <a href="#pricing" className={`nav-link ${isActive('pricing')}`} onClick={(e) => { e.preventDefault(); scrollToSection('pricing'); }}>Pricing</a>
                    <a href="#connect" className={`nav-link ${isActive('connect')}`} onClick={(e) => { e.preventDefault(); scrollToSection('connect'); }}>Connect</a>
                    <button className="btn btn-primary" onClick={() => scrollToSection('connect')}>Book a Schedule</button>
                </div>

                <button className="navbar-mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>

                {isOpen && (
                    <div className="navbar-mobile-menu">
                        <a href="#demo" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('demo'); }}>Demo</a>
                        <a href="#pricing" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('pricing'); }}>Pricing</a>
                        <a href="#connect" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('connect'); }}>Connect</a>
                        <button className="btn btn-primary" onClick={() => scrollToSection('connect')}>Book a Schedule</button>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;

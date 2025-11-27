import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import "./HeroAnimation.css";

const HeroAnimation = () => {
    const canvasRef = useRef(null);
    let particles = [];

    // Simple dots + connecting lines
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        canvas.width = window.innerWidth;
        canvas.height = 300;

        particles = Array.from({ length: 40 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.6,
            vy: (Math.random() - 0.5) * 0.6,
        }));

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach((p, i) => {
                // Move
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

                // Dot
                ctx.beginPath();
                ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
                ctx.fillStyle = "#3b82f6";
                ctx.fill();

                // Lines between nearby dots
                particles.forEach((p2) => {
                    const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                    if (dist < 120) {
                        ctx.strokeStyle = "rgba(59,130,246,0.25)";
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                });
            });

            requestAnimationFrame(draw);
        };

        draw();
    }, []);

    // Character-by-character text animation
    const text = "AI Agents for Effortless Automation.";
    const chars = text.split("");

    return (
        <div className="hero-wrapper">
            <canvas ref={canvasRef} className="hero-canvas" />

            <motion.h1
                className="hero-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.7, duration: 1 }}
            >
                {chars.map((ch, i) => (
                    <motion.span
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2 + i * 0.03, duration: 0.3 }}
                    >
                        {ch}
                    </motion.span>
                ))}
            </motion.h1>
        </div>
    );
};

export default HeroAnimation;

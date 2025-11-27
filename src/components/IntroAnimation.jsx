import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IntroAnimation = ({ onComplete }) => {
    const canvasRef = useRef(null);
    const [opacity, setOpacity] = useState(1);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        let animationFrameId;
        let particles = [];

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        class Particle {
            constructor(x, y, targetX, targetY) {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.targetX = targetX;
                this.targetY = targetY;
                this.vx = 0;
                this.vy = 0;
                this.friction = 0.94;
                this.ease = 0.05; // Slower ease for smoother effect
                this.size = 2;
                this.color = '#2563eb';
            }

            update() {
                const dx = this.targetX - this.x;
                const dy = this.targetY - this.y;

                this.vx += dx * this.ease;
                this.vy += dy * this.ease;

                this.vx *= this.friction;
                this.vy *= this.friction;

                this.x += this.vx;
                this.y += this.vy;
            }

            draw() {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const init = () => {
            // Draw text to get positions
            ctx.fillStyle = 'white';
            ctx.font = 'bold 120px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            const text = 'HackEval';
            ctx.fillText(text, canvas.width / 2, canvas.height / 2);

            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Sample pixels
            for (let y = 0; y < canvas.height; y += 4) { // Density
                for (let x = 0; x < canvas.width; x += 4) {
                    if (data[(y * 4 * canvas.width + x * 4) + 3] > 128) {
                        particles.push(new Particle(x, y, x, y));
                    }
                }
            }
        };

        init();

        let frameCount = 0;
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Connect particles
            // Optimization: Only connect some particles to avoid performance hit

            particles.forEach(p => {
                p.update();
                p.draw();
            });

            // Draw connections for a "network" feel
            ctx.strokeStyle = 'rgba(37, 99, 235, 0.15)';
            ctx.lineWidth = 1;

            // Simple connection logic for visual flair without O(n^2)
            for (let i = 0; i < particles.length; i += 10) {
                const p = particles[i];
                if (Math.abs(p.x - p.targetX) < 10 && Math.abs(p.y - p.targetY) < 10) {
                    // Only connect when settled
                    // This is a simplified visual effect
                }
            }

            frameCount++;

            if (frameCount < 250) { // Run for ~4 seconds
                animationFrameId = requestAnimationFrame(animate);
            } else {
                setOpacity(0);
                setTimeout(onComplete, 1000);
            }
        };

        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, [onComplete]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: opacity }}
            transition={{ duration: 1 }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: '#ffffff',
                zIndex: 9999,
                pointerEvents: 'none',
                display: opacity === 0 ? 'none' : 'block'
            }}
        >
            <canvas ref={canvasRef} />
        </motion.div>
    );
};

export default IntroAnimation;

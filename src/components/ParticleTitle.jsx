import React, { useEffect, useRef } from 'react';

const ParticleTitle = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });

        let particles = [];
        let frameId;
        let forming = true;
        let timer = 0;

        const TEXT = "HackEval";
        const STEP = 5;
        const FORM_TIME = 160;

        class Particle {
            constructor(tx, ty) {
                this.x = canvas.width / 2;
                this.y = canvas.height / 2;
                this.tx = tx;
                this.ty = ty;
                this.vx = 0;
                this.vy = 0;
                this.size = 2.2;
                this.color = "#2563eb";
            }

            update() {
                const dx = (forming ? this.tx : canvas.width / 2 - 120 + Math.random() * 240) - this.x;
                const dy = (forming ? this.ty : canvas.height / 2 - 80 + Math.random() * 160) - this.y;

                this.vx += dx * 0.04;
                this.vy += dy * 0.04;

                this.vx *= 0.92;
                this.vy *= 0.92;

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
            particles = [];
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const fontSize = canvas.width < 700 ? 80 : 150; // BIGGER TEXT
            ctx.font = `900 ${fontSize}px Inter`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillStyle = "white";

            ctx.fillText(TEXT, canvas.width / 2, canvas.height / 2);

            const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (let y = 0; y < canvas.height; y += STEP) {
                for (let x = 0; x < canvas.width; x += STEP) {
                    if (img.data[(y * canvas.width + x) * 4 + 3] > 128) {
                        particles.push(new Particle(x, y));
                    }
                }
            }
        };

        const resize = () => {
            canvas.width = canvas.parentElement.offsetWidth;
            canvas.height = 260; // bigger canvas for big text
            init();
        };

        resize();
        window.addEventListener("resize", resize);

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            timer++;
            if (forming && timer > FORM_TIME) {
                forming = false;
                timer = 0;
            }
            if (!forming && timer > FORM_TIME / 2) {
                forming = true;
                timer = 0;
            }

            particles.forEach(p => {
                p.update();
                p.draw();
            });

            frameId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            cancelAnimationFrame(frameId);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <div style={{ width: "100%", height: "260px", display: "flex", justifyContent: "center", alignItems: "center" }}>
            <canvas ref={canvasRef} style={{ width: "100%", height: "100%" }} />
        </div>
    );
};

export default ParticleTitle;

import { useEffect, useRef } from 'react';

export default function AtmosphericParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particleCount = prefersReducedMotion ? 28 : 65;
    const particles = Array.from({ length: particleCount }, (_, i) => {
      const isFirefly = i % 4 === 0;
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: isFirefly ? Math.random() * 2.2 + 1.1 : Math.random() * 1.8 + 0.6,
        speedY: isFirefly ? -(Math.random() * 0.25 + 0.08) : Math.random() * 0.45 + 0.15,
        speedX: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.55 + 0.2,
        isFirefly,
        hue: i % 8 === 0 ? '251, 191, 36' : '96, 165, 250',
        phase: Math.random() * Math.PI * 2,
      };
    });

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(p.phase) * 0.12;
          p.phase += 0.02;

          if (p.y > canvas.height + 10) p.y = -10;
          if (p.y < -10) p.y = canvas.height + 10;
          if (p.x > canvas.width + 10) p.x = -10;
          if (p.x < -10) p.x = canvas.width + 10;
        }

        const pulse = p.isFirefly ? 0.65 + 0.35 * Math.sin(p.phase * 1.6) : 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        if (p.isFirefly) {
          ctx.shadowBlur = 12;
          ctx.shadowColor = `rgba(${p.hue}, 0.85)`;
          ctx.fillStyle = `rgba(${p.hue}, ${p.alpha * pulse})`;
        } else {
          ctx.shadowBlur = 0;
          ctx.fillStyle = `rgba(219, 234, 254, ${p.alpha * 0.7})`;
        }
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="atmospheric-canvas"
    />
  );
}

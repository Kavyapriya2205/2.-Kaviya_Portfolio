import { useEffect, useRef, useState } from 'react';

export function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-block ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export function TiltCard({ children, className = '', intensity = 4, as: Tag = 'div', ...props }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * intensity * 2;
    const rotateX = (0.5 - y) * intensity * 2;

    el.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <Tag
      ref={cardRef}
      className={`tilt-3d ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function SectionTitle({ title, eyebrow, align = 'center' }) {
  return (
    <div className={`neon-section-head neon-section-head--${align}`}>
      {eyebrow && <span className="neon-eyebrow">{eyebrow}</span>}
      <h2 className="neon-section-title">{title}</h2>
    </div>
  );
}

export function WaveCorner({ position = 'bottom-left', variant = 'primary' }) {
  return (
    <span
      className={`neon-ambient-orb neon-ambient-orb--${position} ${
        variant === 'hero' ? 'neon-ambient-orb--hero' : ''
      }`}
      aria-hidden="true"
    />
  );
}

export function SparkleCluster({ className = '', color = '#FF6B5B' }) {
  return (
    <svg
      className={`neon-sparkles ${className}`}
      viewBox="0 0 48 48"
      width="22"
      height="22"
      aria-hidden="true"
    >
      <path
        d="M18,4 L20.5,14.5 L31,17 L20.5,19.5 L18,30 L15.5,19.5 L5,17 L15.5,14.5 Z"
        fill={color}
      />
      <path
        d="M36,24 L37.5,30 L43.5,31.5 L37.5,33 L36,39 L34.5,33 L28.5,31.5 L34.5,30 Z"
        fill={color}
        opacity="0.75"
      />
    </svg>
  );
}

export function DoodleHeart({ className = '', color = '#FF6B5B' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 44 40"
      width="22"
      height="20"
      aria-hidden="true"
    >
      <path
        d="M22,34 C14,27 5,20 5,12.5 C5,7.5 9,4.5 13.5,4.5 C17,4.5 20,7 22,10.5 C24,7 27,4.5 30.5,4.5 C35,4.5 39,7.5 39,12.5 C39,20 30,27 22,34 Z"
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

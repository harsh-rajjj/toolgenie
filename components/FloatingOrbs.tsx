'use client';

import { useEffect, useRef } from 'react';

export default function FloatingOrbs() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const orbs = [
      { x: 0.2, y: 0.3, r: 200, color: 'rgba(94, 92, 230, 0.06)', speed: 0.0003, phase: 0 },
      { x: 0.7, y: 0.2, r: 250, color: 'rgba(191, 90, 242, 0.05)', speed: 0.0004, phase: 2 },
      { x: 0.5, y: 0.7, r: 180, color: 'rgba(48, 209, 88, 0.04)', speed: 0.0002, phase: 4 },
      { x: 0.8, y: 0.6, r: 160, color: 'rgba(255, 55, 95, 0.03)', speed: 0.0005, phase: 1 },
      { x: 0.3, y: 0.8, r: 220, color: 'rgba(100, 210, 255, 0.04)', speed: 0.00035, phase: 3 },
    ];

    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      orbs.forEach(orb => {
        const px = (orb.x + Math.sin(time * orb.speed + orb.phase) * 0.08) * canvas.width;
        const py = (orb.y + Math.cos(time * orb.speed * 0.7 + orb.phase) * 0.06) * canvas.height;
        const gradient = ctx.createRadialGradient(px, py, 0, px, py, orb.r);
        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(px, py, orb.r, 0, Math.PI * 2);
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
      aria-hidden="true"
    />
  );
}

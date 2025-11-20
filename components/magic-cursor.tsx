'use client';

import { useEffect, useRef } from 'react';

export const MagicCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const mouseXRef = useRef(0);
  const mouseYRef = useRef(0);
  const cursorXRef = useRef(0);
  const cursorYRef = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseXRef.current = e.clientX;
      mouseYRef.current = e.clientY;

      // Create trail effect
      if (Math.random() > 0.8 && trailRef.current) {
        const trail = document.createElement('div');
        trail.className = 'fixed w-2 h-2 bg-accent/40 rounded-full pointer-events-none';
        trail.style.left = `${e.clientX}px`;
        trail.style.top = `${e.clientY}px`;
        trail.style.transform = 'translate(-50%, -50%)';
        trail.style.animation = 'fadeOut 0.6s ease-out forwards';
        trail.style.zIndex = '40';
        trailRef.current.appendChild(trail);

        setTimeout(() => trail.remove(), 600);
      }
    };

    const animateCursor = () => {
      if (!cursorRef.current) return;

      // Smooth cursor follow with easing
      cursorXRef.current += (mouseXRef.current - cursorXRef.current) * 0.2;
      cursorYRef.current += (mouseYRef.current - cursorYRef.current) * 0.2;

      cursorRef.current.style.left = `${cursorXRef.current}px`;
      cursorRef.current.style.top = `${cursorYRef.current}px`;

      requestAnimationFrame(animateCursor);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animateCursor();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      <style>{`
        @keyframes fadeOut {
          to {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0);
          }
        }
        
        @keyframes cursorPulse {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            box-shadow: 0 0 20px rgba(168, 85, 247, 0.6), inset 0 0 10px rgba(168, 85, 247, 0.3);
          }
          50% {
            transform: translate(-50%, -50%) scale(1.2);
            box-shadow: 0 0 40px rgba(168, 85, 247, 0.8), inset 0 0 15px rgba(168, 85, 247, 0.5);
          }
        }
      `}</style>
      
      {/* Trail container */}
      <div ref={trailRef} className="fixed inset-0 pointer-events-none" style={{ zIndex: 40 }} />

      {/* Main cursor */}
      <div
        ref={cursorRef}
        className="fixed w-6 h-6 pointer-events-none mix-blend-screen"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.8) 0%, rgba(168, 85, 247, 0.4) 70%, transparent 100%)',
          boxShadow: '0 0 20px rgba(168, 85, 247, 0.6), inset 0 0 10px rgba(168, 85, 247, 0.3)',
          zIndex: 40,
          animation: 'cursorPulse 2s ease-in-out infinite',
          borderRadius: '50%',
        }}
      />

      {/* Cursor glow ring */}
      <div
        ref={cursorRef as any}
        className="fixed w-8 h-8 pointer-events-none"
        style={{
          left: 'var(--cursor-x, 0px)',
          top: 'var(--cursor-y, 0px)',
          border: '2px solid rgba(168, 85, 247, 0.3)',
          borderRadius: '50%',
          zIndex: 40,
          transform: 'translate(-50%, -50%)',
          animation: 'spin 4s linear infinite',
        }}
      />
    </>
  );
};

'use client';

import { useEffect, useRef } from 'react';

export const DynamicBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      opacity: number;
      lifespan: number;
      age: number;
      type: 'orb' | 'trail' | 'glow';
    }

    const particles: Particle[] = [];
    
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    let isDarkMode = mediaQuery.matches;
    
    mediaQuery.addEventListener('change', (e) => {
      isDarkMode = e.matches;
    });

    const colorPalettes = {
      light: {
        primary: '#6366F1',
        accent: '#06B6D4',
        secondary: '#8B5CF6',
        gold: '#FBBF24',
        particles: ['#6366F1', '#06B6D4', '#8B5CF6', '#FBBF24', '#EC4899'],
        // Lowered background alpha so dynamic canvas doesn't wash out text in light mode
        bg: 'rgba(248, 250, 252, 0.25)',
        // Softer ribbons
        ribbon: 'rgba(99, 102, 241, 0.08)',
      },
      dark: {
        primary: '#818CF8',
        accent: '#22D3EE',
        secondary: '#A78BFA',
        gold: '#FCD34D',
        particles: ['#818CF8', '#22D3EE', '#A78BFA', '#FCD34D', '#F472B6'],
        bg: 'rgba(15, 23, 42, 0.85)',
        ribbon: 'rgba(129, 140, 248, 0.2)',
      },
    };

    const createParticle = (x?: number, y?: number): Particle => {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 1 + 0.5;
      return {
        x: x ?? Math.random() * canvas.width,
        y: y ?? Math.random() * canvas.height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: Math.random() * 3 + 0.5,
        color: isDarkMode ? colorPalettes.dark.particles[Math.floor(Math.random() * colorPalettes.dark.particles.length)] : colorPalettes.light.particles[Math.floor(Math.random() * colorPalettes.light.particles.length)],
        // reduce particle opacity in general so they don't compete with text
        opacity: Math.random() * 0.4 + 0.05,
        lifespan: Math.random() * 300 + 200,
        age: 0,
        type: Math.random() > 0.7 ? 'glow' : 'trail',
      };
    };

    for (let i = 0; i < 40; i++) {
      particles.push(createParticle());
    }

    let time = 0;
    let mouseX = canvas.width / 2;
    let mouseY = canvas.height / 2;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      if (Math.random() > 0.95 && particles.length < 80) {
        particles.push(createParticle(mouseX + (Math.random() - 0.5) * 50, mouseY + (Math.random() - 0.5) * 50));
      }
    });

    const drawMorphingOrbital = (centerX: number, centerY: number, time: number, radius: number, color: string, opacity: number) => {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;

      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        const r = radius + i * 20;
        const segments = 200;
        for (let j = 0; j < segments; j++) {
          const angle = (j / segments) * Math.PI * 2;
          const wave = Math.sin(time * 0.002 + angle * 2) * 10;
          const x = centerX + Math.cos(angle + time * 0.0005) * (r + wave);
          const y = centerY + Math.sin(angle + time * 0.0005) * (r + wave);
          if (j === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawFlowingRibbons = (time: number, palette: any) => {
      ctx.save();
      
      for (let ribbonIdx = 0; ribbonIdx < 3; ribbonIdx++) {
        ctx.strokeStyle = isDarkMode ? colorPalettes.dark.particles[ribbonIdx % colorPalettes.dark.particles.length] : colorPalettes.light.particles[ribbonIdx % colorPalettes.light.particles.length];
        ctx.globalAlpha = 0.15 + Math.sin(time * 0.001 + ribbonIdx) * 0.1;
        ctx.lineWidth = 1;
        ctx.beginPath();

        const startY = (canvas.height / 3) * (ribbonIdx + 1);
        for (let x = 0; x < canvas.width; x += 5) {
          const y = startY + Math.sin((x + time * 0.3) * 0.01 + ribbonIdx) * 30 + Math.cos((x - time * 0.2) * 0.008) * 20;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();
    };

    const animate = () => {
      time += 1;

      const palette = isDarkMode ? colorPalettes.dark : colorPalettes.light;
      
      ctx.fillStyle = palette.bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // make the background gradient subtler in light mode
      const gradientOpacity = 0.18 + Math.sin(time * 0.0005) * 0.06;
      const bgGradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      
      if (isDarkMode) {
        bgGradient.addColorStop(0, `rgba(30, 41, 82, ${gradientOpacity * 0.2})`);
        bgGradient.addColorStop(0.5, `rgba(25, 35, 70, ${gradientOpacity * 0.15})`);
        bgGradient.addColorStop(1, `rgba(20, 30, 60, ${gradientOpacity * 0.2})`);
      } else {
        bgGradient.addColorStop(0, `rgba(230, 240, 255, ${gradientOpacity * 0.08})`);
        bgGradient.addColorStop(0.5, `rgba(240, 245, 255, ${gradientOpacity * 0.05})`);
        bgGradient.addColorStop(1, `rgba(225, 235, 250, ${gradientOpacity * 0.08})`);
      }
      
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      drawFlowingRibbons(time, palette);

      // lower orbital opacities so they add texture but don't overwhelm text
      drawMorphingOrbital(canvas.width * 0.2, canvas.height * 0.3, time, 80, palette.accent, 0.12 + Math.sin(time * 0.0008) * 0.04);
      drawMorphingOrbital(canvas.width * 0.8, canvas.height * 0.7, time, 100, palette.secondary, 0.10 + Math.cos(time * 0.0007) * 0.03);
      drawMorphingOrbital(canvas.width * 0.5, canvas.height * 0.5, time, 120, palette.primary, 0.08 + Math.sin(time * 0.0006) * 0.02);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        
        p.age += 1;
        const progress = p.age / p.lifespan;

        p.opacity *= 0.98;

        p.vx *= 0.95;
        p.vy *= 0.95;
        p.x += p.vx;
        p.y += p.vy;

        p.y -= 0.2;

        if (p.x < -50) p.x = canvas.width + 50;
        if (p.x > canvas.width + 50) p.x = -50;
        if (p.y < -50) p.y = canvas.height + 50;
        if (p.y > canvas.height + 50) p.y = -50;

        ctx.save();
        ctx.globalAlpha = p.opacity * (1 - progress * 0.5);
        ctx.fillStyle = p.color;

        if (p.type === 'glow') {
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3);
          gradient.addColorStop(0, p.color);
          gradient.addColorStop(1, `${p.color}00`);
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        if (p.age > p.lifespan) {
          particles.splice(i, 1);
        }
      }

      if (particles.length < 50 && Math.random() > 0.7) {
        particles.push(createParticle());
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-50"
      style={{
        background: 'transparent',
      }}
    />
  );
};

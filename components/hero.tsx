'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { personalInfo, socialLinks } from '@/data/resume';
import { GradientTextAnimated } from './gradient-text-animated';

const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative overflow-hidden min-h-screen flex items-center justify-center">
      {/* Animated background gradient */}
      <canvas className="absolute inset-0 -z-10" id="heroCanvas"></canvas>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 w-full">
        <div className="max-w-3xl mx-auto text-center md:text-left">
          {/* Left side - Text */}
          <div
            className={`space-y-8 transform transition-all duration-1000 ease-out ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="space-y-4">
              <p className="text-sm font-semibold text-primary uppercase tracking-widest animate-fade-in-down">
                Welcome to my portfolio
              </p>
              <h1 className="text-6xl md:text-7xl font-bold leading-tight bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Hi, I&apos;m{' '}
                <GradientTextAnimated text={personalInfo.name} />
              </h1>
            </div>

            <p className="text-2xl md:text-3xl font-semibold text-foreground animate-fade-in-up" style={{animationDelay: '0.1s'}}>
              {personalInfo.title}
            </p>

            <p className="text-lg text-foreground/90 leading-relaxed max-w-2xl animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              {personalInfo.tagline}
            </p>

            {/* CTA Buttons with enhanced hover */}
            <div className="flex flex-col sm:flex-row gap-6 pt-6 animate-fade-in-up" style={{animationDelay: '0.3s'}}>
              <Button
                size="lg"
                className="gap-2 hover-lift hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 group text-base px-8 py-6"
                onClick={() =>
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                View My Work
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
              <a
                href="/CV_1.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-4 inline-flex items-center rounded-md border border-border/50 bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-card/90"
              >
                View Resume
              </a>
            </div>

            {/* Social Links with staggered animation */}
            <div className="flex gap-4 pt-6 justify-center md:justify-start animate-fade-in-up" style={{animationDelay: '0.4s'}}>
              {[
                { name: 'LinkedIn', url: socialLinks[0].url },
                { name: 'GitHub', url: socialLinks[1].url },
              ].map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-4 rounded-full bg-muted/50 hover:bg-primary/20 transition-all duration-300 text-foreground hover:scale-125 hover:shadow-lg backdrop-blur-sm border border-border/50 hover:border-primary/50`}
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${0.4 + idx * 0.1}s forwards`,
                    opacity: 0,
                  }}
                >
                  {link.name === 'LinkedIn' ? (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.39v-1.2h-2.84v8.37h2.84v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.84M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.544 2.914 1.19.092-.926.35-1.545.636-1.9-2.22-.252-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.137 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                    </svg>
                  )}
                </a>
              ))}
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-4 rounded-full bg-muted/50 hover:bg-primary/20 transition-all duration-300 text-foreground hover:scale-125 hover:shadow-lg backdrop-blur-sm border border-border/50 hover:border-primary/50"
                style={{
                  animation: `fadeInUp 0.6s ease-out 0.6s forwards`,
                  opacity: 0,
                }}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

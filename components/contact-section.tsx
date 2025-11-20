'use client';

import { useState } from 'react';
import { AnimatedSection } from './animated-section';
import { personalInfo } from '@/data/resume';

const ContactSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
      url: personalInfo.linkedin || '#',
    },
    {
      name: 'GitHub',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      ),
      url: personalInfo.github || '#',
    },
    {
      name: 'Email',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      url: `mailto:${personalInfo.email}`,
    },
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-primary/20 to-accent/10 rounded-full blur-3xl animate-pulse opacity-50"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-accent/20 to-primary/10 rounded-full blur-3xl animate-pulse opacity-50" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative">
        <AnimatedSection animation="fadeInUp" className="text-center mb-16">
          <div className="inline-block">
            <span className="text-sm font-semibold text-primary/80 uppercase tracking-widest">Let&apos;s Connect</span>
            <h2 className="text-5xl md:text-6xl font-bold mt-2 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient-flow">
              Say Hello
            </h2>
            <p className="text-lg text-foreground/90 mt-4 max-w-2xl mx-auto leading-relaxed">
              Interested in collaborating or want to grab coffee? I&apos;d love to hear from you. Feel free to reach out through any channel.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="slideInUp" className="mb-16">
          <div className="relative">
            {/* Background gradient effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 rounded-2xl blur-xl"></div>

            <div className="relative bg-background/50 backdrop-blur-sm border border-border/30 rounded-2xl p-8 md:p-12">
              {/* Section title */}
              <h3 className="text-xl font-bold mb-8 text-foreground/90">Connect With Me</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {socialLinks.map((link, idx) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative"
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <div className="relative p-8 rounded-xl bg-card/80 border border-border/50 transition-all duration-500 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
                      <div className="absolute -inset-1 bg-gradient-to-r from-primary/10 to-accent/10 opacity-0 group-hover:opacity-50 blur-xl transition-all duration-500 rounded-xl"></div>

                      {/* Icon with scale animation */}
                      <div className="relative z-10 flex flex-col items-center">
                        <div className="mb-4 text-primary/80 group-hover:text-primary transition-colors duration-500 transform group-hover:scale-125 group-hover:-rotate-12">
                          {link.icon}
                        </div>
                        <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors duration-500">{link.name}</h4>

                        {/* Smooth underline reveal */}
                        <div className="mt-4 h-0.5 w-0 bg-gradient-to-r from-primary to-accent group-hover:w-8 transition-all duration-500 rounded-full"></div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              <div className="border-t border-border/30 pt-8">
                <p className="text-sm text-foreground/90 mb-4 text-center">Or reach out directly:</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="group text-primary hover:text-accent transition-colors duration-300 font-medium flex items-center gap-2"
                  >
                    <span className="w-0 group-hover:w-2 transition-all duration-300"></span>
                    {personalInfo.email}
                    <span className="w-0 group-hover:w-2 transition-all duration-300"></span>
                  </a>
                  <span className="hidden sm:block w-1 h-1 rounded-full bg-border/50"></span>
                  <a
                    href={`tel:${personalInfo.phone}`}
                    className="group text-primary hover:text-accent transition-colors duration-300 font-medium flex items-center gap-2"
                  >
                    <span className="w-0 group-hover:w-2 transition-all duration-300"></span>
                    {personalInfo.phone}
                    <span className="w-0 group-hover:w-2 transition-all duration-300"></span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="fadeInUp" className="text-center" style={{ animationDelay: '0.2s' }}>
          <p className="text-sm text-foreground/90">
            Whether it&apos;s about AI, machine learning, or just having a good conversation, I&apos;m always open to new opportunities.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ContactSection;

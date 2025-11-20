'use client';

import { useState } from 'react';
import { publications } from '@/data/resume';
import { AnimatedSection } from './animated-section';

const PublicationsSection = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section className="py-20 border-t border-border/50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation="fadeInUp">
          <h2 className="text-3xl font-bold mb-12">Research & Publications</h2>
        </AnimatedSection>

        <div className="space-y-4">
          {publications.map((pub, idx) => (
            <div
              key={pub.id}
              className="border border-border/50 rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group animate-fade-in-up"
              style={{
                animationDelay: `${idx * 100}ms`,
              }}
            >
              <button
                onClick={() =>
                  setExpandedId(expandedId === pub.id ? null : pub.id)
                }
                className="w-full flex items-start justify-between p-6 bg-card/80 hover:bg-card transition-all duration-300 group-hover:-translate-y-0.5"
              >
                <div className="text-left flex-1">
                  <h3 className="font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                    {pub.title}
                  </h3>
                  {pub.date && (
                    <p className="text-sm text-foreground/90 group-hover:text-foreground transition-colors duration-300">
                      {pub.date}
                    </p>
                  )}
                </div>
                <svg
                  className={`w-5 h-5 text-foreground/90 transition-all duration-500 flex-shrink-0 ml-4 transform group-hover:text-primary ${
                    expandedId === pub.id ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </button>

              {expandedId === pub.id && (
                <div className="border-t border-border/50 p-6 bg-muted/50 animate-slide-in-down">
                  <p className="text-foreground/90 mb-4 leading-relaxed">
                    {pub.description}
                  </p>
                  {pub.link && (
                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors text-sm font-medium group/link"
                    >
                      View Publication
                      <svg className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PublicationsSection;

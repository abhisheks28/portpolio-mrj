'use client';

import { experience, education } from '@/data/resume';
import { AnimatedSection } from './animated-section';

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 border-t border-border/50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation="fadeInUp">
          <h2 className="text-3xl font-bold mb-12">Experience & Education</h2>
        </AnimatedSection>

        {/* Experience */}
        <div className="mb-16">
          <AnimatedSection animation="slideInUp">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
              Work Experience
            </h3>
          </AnimatedSection>

          <div className="space-y-8">
            {experience.map((exp, index) => (
              <div 
                key={exp.id} 
                className="relative animate-fade-in-up"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {index !== experience.length - 1 && (
                  <div className="absolute left-0 top-8 w-0.5 h-12 bg-gradient-to-b from-primary/50 to-border/50 group-hover:from-primary to-accent transition-all duration-500"></div>
                )}

                <div className="flex gap-6 group">
                  <div className="relative mt-1">
                    <div className="w-4 h-4 rounded-full bg-primary border-4 border-background relative z-10 group-hover:scale-125 transition-transform duration-300"></div>
                    <div className="absolute inset-0 w-4 h-4 rounded-full bg-primary/50 animate-pulse"></div>
                  </div>

                  <div className="flex-1 pb-8">
                    <div className="bg-card/80 border border-border/50 rounded-lg p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group-hover:-translate-y-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="text-lg font-bold group-hover:text-primary transition-colors duration-300">{exp.role}</h4>
                          <p className="text-sm text-primary font-semibold">
                            {exp.company}
                          </p>
                        </div>
                        <span className="text-xs text-foreground/90 whitespace-nowrap ml-4 group-hover:text-foreground transition-colors duration-300">
                          {exp.startDate} - {exp.endDate}
                        </span>
                        </div>
                      <ul className="mt-4 space-y-2">
                        {exp.description.map((desc, i) => (
                          <li
                            key={i}
                            className="text-sm text-foreground flex gap-3 group-hover:text-foreground transition-colors duration-300 transform group-hover:translate-x-1"
                            style={{
                              transitionDelay: `${i * 50}ms`,
                            }}
                          >
                            <span className="text-primary mt-1 group-hover:animate-float">•</span>
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="border-t border-border/50 pt-16">
          <AnimatedSection animation="slideInUp" delay="delay-2">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
              <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5m0 0l9 5m-9-5v10l9 5m0 0l9-5m-9 5v-10m0 0l-9-5m9 5l9-5" />
              </svg>
              Education
            </h3>
          </AnimatedSection>

          <div className="space-y-6">
            {education.map((edu, index) => (
              <div
                key={index}
                className="bg-card/80 border border-border/50 rounded-lg p-6 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 hover:-translate-y-1 group animate-fade-in-up cursor-pointer"
                style={{
                  animationDelay: `${experience.length * 100 + index * 100}ms`,
                }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-bold group-hover:text-accent transition-colors duration-300">{edu.school}</h4>
                    <p className="text-sm text-accent font-semibold">
                      {edu.degree}
                    </p>
                  </div>
                  <span className="text-sm text-foreground/90 whitespace-nowrap group-hover:text-foreground transition-colors duration-300">
                    {edu.year}
                  </span>
                </div>
                  <p className="text-sm text-foreground/90 mt-2 group-hover:text-foreground transition-colors duration-300">
                  {edu.gpa && `CGPA: ${edu.gpa}`}
                  {edu.percentage && `Percentage: ${edu.percentage}`}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;

'use client';

import { skills } from '@/data/resume';
import { AnimatedSection } from './animated-section';

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 border-t border-border/50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation="fadeInUp">
          <h2 className="text-3xl font-bold mb-12">Technical Skills</h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skillGroup, groupIdx) => (
            <div
              key={skillGroup.category}
              className="bg-card/80 border border-border/50 rounded-lg p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 group animate-fade-in-up"
              style={{
                animationDelay: `${groupIdx * 150}ms`,
              }}
            >
              <h3 className="font-bold text-lg mb-4 text-primary group-hover:text-accent transition-colors duration-300">
                {skillGroup.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((skill, idx) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium hover:bg-primary/30 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 transform hover:scale-110 group-hover:scale-105 cursor-pointer"
                    style={{
                      transitionDelay: `${idx * 50}ms`,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

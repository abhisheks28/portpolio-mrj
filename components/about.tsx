'use client';

import { AnimatedSection } from './animated-section';

const About = () => {
  return (
    <section id="about" className="py-20 border-t border-border/50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation="fadeInUp">
          <h2 className="text-3xl font-bold mb-12">About Me</h2>
        </AnimatedSection>

        <div className="space-y-6 text-foreground">
          <p className="text-lg leading-relaxed animate-fade-in-up" style={{animationDelay: '0.1s'}}>
            I&apos;m a disciplined and technically proficient AI engineer with a
            strong foundation in Python, machine learning, and applied AI
            research. My passion lies in developing end-to-end AI solutions that
            solve real-world problems across diverse domains including
            healthcare, natural language processing, and recruitment.
          </p>

          <p className="text-lg leading-relaxed animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Currently pursuing my Bachelor&apos;s degree in Computer Science and
            Engineering from Mysore College of Engineering and Management with a
            CGPA of 9.13/10, I&apos;ve been actively involved in research and
            development projects that push the boundaries of AI and ML
            technologies.
          </p>

          <p className="text-lg leading-relaxed animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            My expertise spans from building sophisticated deep learning models
            to architecting full-stack applications. I&apos;m particularly
            interested in making AI accessible and impactful, with recent work
            focusing on speech recognition for accessibility and AI-powered
            solutions for underserved communities.
          </p>
        </div>

        {/* Quick Stats with animated counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-12 border-t border-border/50">
          {[
            { value: '5+', label: 'Projects' },
            { value: '2', label: 'Publications' },
            { value: '9.13', label: 'College CGPA' },
            { value: '7', label: 'Skill Areas' },
          ].map((stat, idx) => (
            <div
              key={stat.label}
              className="group p-4 rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 border border-border/30 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-fade-in-up"
              style={{
                animationDelay: `${0.4 + idx * 0.1}s`,
              }}
            >
              <p className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </p>
              <p className="text-sm text-foreground/90 group-hover:text-foreground transition-colors duration-300">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

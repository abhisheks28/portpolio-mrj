'use client';

import { hackathons } from '@/data/resume';
import { AnimatedSection } from './animated-section';

const HackathonSection = () => {
  const getMedalColor = (achievement: string) => {
    if (achievement.includes('1st') || achievement.includes('Winner')) return 'from-yellow-500 to-yellow-600';
    if (achievement.includes('2nd')) return 'from-slate-400 to-slate-500';
    if (achievement.includes('3rd')) return 'from-orange-600 to-orange-700';
    if (achievement.includes('Deployed')) return 'from-green-500 to-green-600';
    return 'from-primary to-accent';
  };

  const getMedalIcon = (achievement: string) => {
    if (achievement.includes('1st') || achievement.includes('Winner')) return '🥇';
    if (achievement.includes('2nd')) return '🥈';
    if (achievement.includes('3rd')) return '🥉';
    if (achievement.includes('Deployed')) return '✨';
    return '⭐';
  };

  return (
    <section id="hackathons" className="py-20 border-t border-border/50 relative overflow-hidden">
      {/* Background gradient elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation="fadeInUp">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Hackathons & Competitions</h2>
            <p className="text-muted-foreground text-lg">Innovative solutions built under pressure, competing at the highest level</p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {hackathons.map((hackathon, idx) => (
            <div
              key={hackathon.id}
              className="group relative animate-fade-in-up hover:shadow-2xl transition-all duration-500"
              style={{
                animationDelay: `${idx * 100}ms`,
              }}
            >
              {/* Card with animated border */}
              <div className="relative h-full bg-card/80 border border-border/50 rounded-xl p-6 overflow-hidden backdrop-blur-sm hover:border-accent/50 group-hover:bg-card/90 transition-all duration-500">
                {/* Animated background gradient */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: 'radial-gradient(circle at top right, rgba(168, 85, 247, 0.1), transparent 70%)',
                  }}
                />

                <div className="relative z-10">
                  {/* Medal and Achievement */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-4xl">{getMedalIcon(hackathon.achievement)}</span>
                    </div>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-foreground bg-gradient-to-r ${getMedalColor(hackathon.achievement)} shadow-lg`}>
                      {hackathon.achievement}
                    </span>
                  </div>

                  {/* Title and Organizer */}
                  <h3 className="text-xl font-bold mb-1 text-foreground group-hover:text-accent transition-colors duration-300">
                    {hackathon.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-accent"></span>
                    {hackathon.organizer}
                    {hackathon.place && ` • ${hackathon.place}`}
                  </p>

                  {/* Year */}
                  <div className="inline-block px-2 py-1 rounded bg-primary/10 text-primary text-xs font-semibold mb-4">
                    {hackathon.year}
                  </div>

                  {/* Description */}
                  <p className="text-sm leading-relaxed mb-4 text-foreground group-hover:text-foreground transition-colors duration-300">
                    {hackathon.description}
                  </p>

                  {/* Technologies */}
                  {hackathon.technologies && (
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-border/30">
                      {hackathon.technologies.map((tech, i) => (
                        <span
                          key={tech}
                          className="px-2 py-1 rounded text-xs bg-accent/10 text-accent hover:bg-accent/20 transition-colors duration-200"
                          style={{
                            transitionDelay: `${i * 30}ms`,
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Links */}
                  {hackathon.links && (
                    <div className="flex flex-wrap gap-2 pt-4">
                      {hackathon.links.project && (
                        <button
                          onClick={() => window.open(hackathon.links?.project, '_blank')}
                          className="px-3 py-1 rounded text-xs font-semibold bg-primary/20 text-primary hover:bg-primary/30 transition-colors duration-200 hover:shadow-md"
                        >
                          View Project
                        </button>
                      )}
                      {hackathon.links.linkedin && (
                        <button
                          onClick={() => window.open(hackathon.links?.linkedin, '_blank')}
                          className="px-3 py-1 rounded text-xs font-semibold bg-blue-500/20 text-blue-600 dark:text-blue-400 hover:bg-blue-500/30 transition-colors duration-200 hover:shadow-md"
                        >
                          LinkedIn Post
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Hover shine effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: 'linear-gradient(135deg, transparent 0%, rgba(255, 255, 255, 0.1) 50%, transparent 100%)',
                    transform: 'skewX(-20deg)',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HackathonSection;

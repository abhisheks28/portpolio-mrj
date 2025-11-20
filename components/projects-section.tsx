'use client';

import { useState, useMemo } from 'react';
import { projects } from '@/data/resume';
import ProjectCard from './project-card';
import { Input } from '@/components/ui/input';
import { AnimatedSection } from './animated-section';

const ProjectsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['All', 'ML', 'Web', 'Research', 'Healthcare'];

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const categoryMatch =
        selectedCategory === 'All' || project.category === selectedCategory;
      const searchMatch =
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.shortDescription
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        project.technologies.some((tech) =>
          tech.toLowerCase().includes(searchTerm.toLowerCase())
        );
      return categoryMatch && searchMatch;
    });
  }, [selectedCategory, searchTerm]);

  return (
    <section id="projects" className="py-20 border-t border-border/50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation="fadeInUp" className="mb-12">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold border border-primary/20 animate-pulse">
              ✨ My Work
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-background-shift">
            Featured Projects
          </h2>
          <p className="text-lg text-foreground/90 max-w-2xl">
            Explore my AI, ML, and web development projects showcasing real-world applications and research contributions.
          </p>
        </AnimatedSection>

        <div className="space-y-4 mb-8">
          <AnimatedSection animation="fadeInDown" delay="delay-1">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg blur opacity-0 group-focus-within:opacity-100 transition-opacity duration-300"></div>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/90 group-focus-within:text-primary transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <Input
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 transition-all duration-300 focus:shadow-lg focus:shadow-primary/30 bg-card/80 hover:bg-card/70"
                />
              </div>
            </div>
          </AnimatedSection>

          <div className="flex flex-wrap gap-2">
            {categories.map((category, idx) => (
              <AnimatedSection
                key={category}
                animation="slideInUp"
                delay={`delay-${idx + 1}`}
              >
                <button
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-primary/30'
                      : 'bg-muted/50 text-foreground/90 hover:text-foreground hover:shadow-md hover:bg-muted/80'
                  }`}
                >
                  {category}
                </button>
              </AnimatedSection>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <AnimatedSection
              key={project.id}
              animation="scaleIn"
              delay={`delay-${Math.min(idx + 1, 8)}`}
              className="h-full"
            >
              <ProjectCard project={project} />
            </AnimatedSection>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <AnimatedSection animation="fadeInUp" className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-lg text-foreground/90">
              No projects found matching your criteria.
            </p>
          </AnimatedSection>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;

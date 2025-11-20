'use client';

import { Project } from '@/lib/types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  const handleCardClick = () => {
    window.location.href = `/projects/${project.id}`;
  };

  return (
    <div 
      onClick={handleCardClick}
      className="group relative h-full p-6 rounded-lg border border-border/60 bg-card/90 hover:bg-card transition-all duration-500 cursor-pointer overflow-hidden shadow-lg"
      style={{ backdropFilter: 'saturate(120%) blur(6px)' }}
    >
      <div className="absolute inset-0 opacity-30 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-accent/8"></div>
      </div>

      <div className="absolute -inset-1 opacity-0 group-hover:opacity-100 blur-xl bg-gradient-to-r from-primary/20 to-accent/20 transition-opacity duration-500 -z-10 rounded-lg"></div>

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <span className="px-3 py-1 rounded-full bg-primary/12 text-primary text-xs font-semibold group-hover:bg-primary/20 transition-all duration-300 transform group-hover:scale-105">
            {project.category}
          </span>
          {project.links.github && (
              <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110 group-hover:-rotate-12 hover:opacity-100"
            >
              <svg className="w-4 h-4 text-foreground/90 hover:text-primary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.544 2.914 1.19.092-.926.35-1.545.636-1.9-2.22-.252-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.137 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </a>
          )}
        </div>

        <h3 className="text-lg font-bold mb-2 text-foreground group-hover:text-primary transition-all duration-300 group-hover:translate-x-1">
          {project.title}
        </h3>

        <p className="text-sm text-foreground/90 mb-4 line-clamp-2 group-hover:text-foreground transition-colors duration-300">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.slice(0, 3).map((tech, idx) => (
            <span
              key={tech}
              className="px-2 py-1 rounded text-xs bg-secondary/20 text-secondary group-hover:bg-secondary/40 transition-all duration-300 transform group-hover:scale-110"
              style={{
                transitionDelay: `${idx * 50}ms`,
              }}
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="px-2 py-1 rounded text-xs text-foreground/90 group-hover:text-foreground transition-colors duration-300">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>

        {project.metrics && project.metrics.length > 0 && (
          <div className="mb-4 pt-4 border-t border-border/30 space-y-2 group-hover:border-primary/30 transition-colors duration-300">
            {project.metrics.map((metric, idx) => (
              <div 
                key={metric.label} 
                className="flex justify-between text-xs transform group-hover:translate-x-1 transition-transform duration-300"
                style={{
                  transitionDelay: `${idx * 50}ms`,
                }}
              >
                <span className="text-foreground/90 group-hover:text-foreground transition-colors duration-300">{metric.label}</span>
                <span className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-border/30 group-hover:border-primary/30 transition-colors duration-300">
          <span className="text-xs text-foreground/90 group-hover:text-foreground transition-colors duration-300">Learn more</span>
          <svg className="w-4 h-4 text-primary transform transition-all duration-300 group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:scale-125" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

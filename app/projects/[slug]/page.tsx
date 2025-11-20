import { projects } from '@/data/resume';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.id,
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.id === params.slug);
  if (!project) return {};
  return {
    title: `${project.title} - Manoj N`,
    description: project.shortDescription,
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.id === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <main>
      {/* Header */}
      <div className="border-b border-border/50 bg-muted/50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-foreground/90 hover:text-foreground transition-colors mb-6 group"
          >
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Projects
          </Link>

          <div className="space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
              {project.category}
            </span>
            <h1 className="text-4xl font-bold">{project.title}</h1>
            <p className="text-lg text-foreground/90">
              {project.shortDescription}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Description */}
        {project.fullDescription && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">About This Project</h2>
            <p className="text-foreground/90 leading-relaxed">
              {project.fullDescription}
            </p>
          </section>
        )}

        {/* Technologies */}
        <section className="mb-12 pb-12 border-b border-border/50">
          <h2 className="text-2xl font-bold mb-4">Technologies</h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-full bg-secondary/20 text-secondary font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Metrics */}
        {project.metrics && project.metrics.length > 0 && (
          <section className="mb-12 pb-12 border-b border-border/50">
            <h2 className="text-2xl font-bold mb-4">Key Metrics</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="bg-card/80 border border-border/50 rounded-lg p-4">
                  <p className="text-sm text-foreground/90 mb-1">
                    {metric.label}
                  </p>
                  <p className="text-xl font-bold text-primary">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Implementation Steps */}
        {project.steps && project.steps.length > 0 && (
          <section className="mb-12 pb-12 border-b border-border/50">
            <h2 className="text-2xl font-bold mb-4">Implementation Steps</h2>
            <ol className="space-y-4">
              {project.steps.map((step, index) => (
                <li key={index} className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-sm">
                    {index + 1}
                  </span>
                  <div className="pt-1">
                    <p className="text-foreground/90">{step}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Links */}
        <section>
          <h2 className="text-2xl font-bold mb-4">Project Links</h2>
          <div className="flex flex-wrap gap-4">
            {project.links.github && (
              <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                <Button className="gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.544 2.914 1.19.092-.926.35-1.545.636-1.9-2.22-.252-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.137 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                  View on GitHub
                </Button>
              </a>
            )}
            {project.links.live && (
              <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Live Demo
                </Button>
              </a>
            )}
            {project.links.paper && (
              <a href={project.links.paper} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Research Paper
                </Button>
              </a>
            )}
          </div>
        </section>
      </div>

      {/* Related Projects */}
      <section className="border-t border-border/50 py-12 bg-muted/50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Other Projects</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {projects
              .filter((p) => p.id !== project.id)
              .slice(0, 2)
              .map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.id}`}
                  className="p-4 rounded-lg border border-border/50 hover:border-primary/50 transition-colors group"
                >
                  <h3 className="font-bold group-hover:text-primary transition-colors mb-2">
                    {p.title}
                  </h3>
                  <p className="text-sm text-foreground/90">{p.shortDescription}</p>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </main>
  );
}

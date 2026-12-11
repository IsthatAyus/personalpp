import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import BlogLayout from '../components/BlogLayout';
import NotFound from './NotFound';
import { projects } from '../data';
import { prefersReducedMotion } from '../motion';
import './project-case-study.css';

gsap.registerPlugin(useGSAP);

function ProjectCaseStudyContent({ project, index }) {
  const rootRef = useRef(null);
  const currentIndex = projects.indexOf(project);
  const previousProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const video = project.caseStudy.video;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from('.case-entrance', {
        autoAlpha: 0,
        y: 12,
        duration: 0.55,
        ease: 'power2.out',
        stagger: 0.08,
        clearProps: 'all',
      });
    },
    { scope: rootRef, dependencies: [project.slug], revertOnUpdate: true },
  );

  return (
    <BlogLayout activePage="projects">
      <article className="case-study" ref={rootRef}>
        <header className="case-hero">
          <nav className="case-topline" aria-label="Project navigation">
            <Link to="/projects/" className="case-back">
              <small aria-hidden="true">←</small> All projects
            </Link>
            <p className="case-count">
              <small className="case-prompt" aria-hidden="true">$</small>
              project {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </p>
          </nav>

          <section className="case-intro case-entrance">
            <p className="case-eyebrow">{project.tag}</p>
            <h1 className="case-title">{project.title}</h1>
            <p className="case-summary">{project.description}</p>
            <nav className="case-links" aria-label="Project links">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  View source <small aria-hidden="true">↗</small>
                </a>
              )}
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer">
                  Visit live project <small aria-hidden="true">↗</small>
                </a>
              )}
            </nav>
            {project.caseStudy.outcome && (
              <aside className="case-outcome" aria-label="Project outcome">
                <strong>{project.caseStudy.outcome.value}</strong>
                <p>{project.caseStudy.outcome.label}</p>
              </aside>
            )}
          </section>

          <section className="case-system case-entrance" aria-labelledby="case-system-title">
            <header className="case-section-heading">
              <p className="case-eyebrow">System map</p>
              <h2 id="case-system-title">How it fits together</h2>
            </header>
            <ol className="case-flow">
              {project.caseStudy.flow.map((layer) => (
                <li className="case-flow-step" key={`${layer.label}-${layer.name}`}>
                  <small>{layer.label}</small>
                  <h3>{layer.name}</h3>
                  <p>{layer.detail}</p>
                </li>
              ))}
            </ol>
            {project.caseStudy.supporting.length > 0 && (
              <p className="case-supporting">
                <strong>Supporting technologies</strong>
                {project.caseStudy.supporting.join(' · ')}
              </p>
            )}
          </section>
        </header>

        <section className="case-section case-entrance" aria-labelledby="case-features-title">
          <header className="case-section-heading">
            <p className="case-eyebrow">Project scope</p>
            <h2 id="case-features-title">Features</h2>
          </header>
          <ul className="case-features">
            {project.caseStudy.features.map((feature) => (
              <li key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="case-section case-entrance" aria-labelledby="case-stack-title">
          <header className="case-section-heading">
            <p className="case-eyebrow">Tools and technologies</p>
            <h2 id="case-stack-title">Built with</h2>
          </header>
          <ul className="case-tech-list">
            {project.tech.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </section>

        {video?.src && (
          <figure className="case-video case-entrance">
            <figcaption className="case-section-heading">
              <p className="case-eyebrow">Walkthrough</p>
              <h2>See it in action</h2>
            </figcaption>
            <video
              src={video.src}
              poster={video.poster}
              controls
              playsInline
              preload="metadata"
              aria-label={`${project.title} project walkthrough`}
            >
              Your browser does not support embedded video.
            </video>
          </figure>
        )}

        <nav className="case-next-projects case-entrance" aria-label="Browse other projects">
          <p className="case-eyebrow">More projects</p>
          <ul>
            {[previousProject, nextProject].map((otherProject) => (
              <li key={otherProject.slug}>
                <Link to={`/projects/${otherProject.slug}/`}>
                  <small>{otherProject.tag}</small>
                  <strong>{otherProject.title}</strong>
                  <small className="case-next-arrow" aria-hidden="true">→</small>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </BlogLayout>
  );
}

export default function ProjectCaseStudy() {
  const { slug } = useParams();
  const index = projects.findIndex((project) => project.slug === slug);
  const project = projects[index];

  if (!project?.caseStudy) return <NotFound />;
  return <ProjectCaseStudyContent project={project} index={index} />;
}

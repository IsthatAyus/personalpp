import { Link } from 'react-router-dom';
import BlogLayout from '../components/BlogLayout';
import { projects } from '../data';
import './project-index.css';

export default function ProjectIndex() {
  return (
    <BlogLayout activePage="projects">
      <article className="project-index-page">
        <header className="project-index-header">
          <section className="project-index-intro">
            <p className="project-index-kicker">Project index</p>
            <h1>Projects</h1>
            <p>
              Full-stack tools, hosting systems, campus products, and a Java game.
              Open a project to see how it works.
            </p>
          </section>
          <p className="project-index-count">
            <strong>{String(projects.length).padStart(2, '0')}</strong>
            <small>projects</small>
          </p>
        </header>

        <section className="project-register" id="project-register" aria-labelledby="project-register-title">
          <header className="project-register-heading">
            <h2 id="project-register-title">Selected work</h2>
            <p>Open a case study for the system map, project details, and technology.</p>
          </header>

          <ol className="project-register-list">
            {projects.map((project, index) => (
              <li className="project-register-item" key={project.slug}>
                <Link to={`/projects/${project.slug}/`} className="project-register-link">
                  <small className="project-register-number">
                    {String(index + 1).padStart(2, '0')}
                  </small>
                  <section className="project-register-copy">
                    <p className="project-register-meta">{project.tag}</p>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </section>
                  <p className="project-register-stack">
                    <small>Built with</small>
                    <span>{project.stack || project.tech.join(' · ')}</span>
                  </p>
                  <small className="project-register-arrow" aria-hidden="true">↗</small>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      </article>
    </BlogLayout>
  );
}

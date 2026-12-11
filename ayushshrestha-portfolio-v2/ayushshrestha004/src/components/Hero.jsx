import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '../motion';

const COMMANDS = [
  '$ terraform apply --auto-approve',
  '$ kubectl rollout status deploy/api',
  '$ docker build -t app:latest .',
  '$ ansible-playbook provision.yml',
  '$ helm upgrade --install prod ./chart',
];

function MiniTerminal() {
  const [display, setDisplay] = useState(COMMANDS[0]);
  const terminalRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    let timeoutId;
    let commandIndex = 0;
    let charIndex = COMMANDS[0].length;
    let deleting = true;
    let isVisible = false;
    let hasStarted = false;

    const schedule = (delay) => {
      clearTimeout(timeoutId);
      if (isVisible && !document.hidden) {
        timeoutId = window.setTimeout(tick, delay);
      }
    };

    const tick = () => {
      const command = COMMANDS[commandIndex];

      if (deleting) {
        charIndex -= 1;
        setDisplay(command.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          commandIndex = (commandIndex + 1) % COMMANDS.length;
          schedule(250);
        } else {
          schedule(22);
        }
        return;
      }

      charIndex += 1;
      setDisplay(command.slice(0, charIndex));
      if (charIndex === command.length) {
        deleting = true;
        schedule(1500);
      } else {
        schedule(45);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) {
        schedule(hasStarted ? 45 : 1500);
        hasStarted = true;
      } else {
        clearTimeout(timeoutId);
      }
    });
    const onVisibilityChange = () => {
      if (document.hidden) clearTimeout(timeoutId);
      else schedule(45);
    };

    observer.observe(terminalRef.current);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <figure className="mini-terminal" ref={terminalRef} aria-label="Rotating DevOps command examples">
      <figcaption className="mini-terminal-bar">
        <span className="mini-terminal-controls" aria-hidden="true">
          <span className="t-dot" />
          <span className="t-dot" />
          <span className="t-dot" />
        </span>
        <span className="mini-terminal-title">ayush@devops:~</span>
      </figcaption>
      <pre className="mini-terminal-body">
        <code className="mini-terminal-command">{display}</code>
        <span className="t-cursor" aria-hidden="true" />
      </pre>
    </figure>
  );
}

export default function Hero({ scrollToSection }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-badge', { y: 8, opacity: 0, duration: 0.25 })
        .from('.title-name', { y: 14, opacity: 0, duration: 0.38 }, '-=0.08')
        .from('.title-role', { y: 8, opacity: 0, duration: 0.3 }, '-=0.2')
        .from('.hero-subtitle', { y: 8, opacity: 0, duration: 0.32 }, '-=0.17')
        .from('.hero-cta > *', {
          y: 6,
          opacity: 0,
          duration: 0.25,
          stagger: 0.06,
        }, '-=0.15')
        .from('.mini-terminal', { y: 10, opacity: 0, duration: 0.35 }, '-=0.25')
        .from('.scroll-indicator', { scaleY: 0, duration: 0.3 }, '-=0.2');
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={rootRef}>
      <div className="hero-bg">
        <div className="grid-pattern" />
      </div>

      <div className="hero-content">
        <div className="hero-copy">
          <div className="hero-badge">
            <span className="status-dot" />
            Available for opportunities
          </div>

          <h1 className="hero-title">
            <span className="hero-title-line title-name">Ayush Shrestha</span>
            <span className="hero-title-line title-role">DevOps Engineer &amp; Full-stack Developer</span>
          </h1>

          <p className="hero-subtitle">
            I design reliable infrastructure and build the products that run on it —
            from CI/CD pipelines to the applications they ship.
          </p>

          <div className="hero-cta">
            <button onClick={() => scrollToSection('projects')} className="btn btn-primary">
              View projects
            </button>
            <a href="/Ayush_Shrestha_Resume.pdf" className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
              Download resume
            </a>
          </div>
        </div>

        <MiniTerminal />
      </div>

      <div className="hero-scroll">
        <span>scroll</span>
        <div className="scroll-indicator" />
      </div>
    </section>
  );
}
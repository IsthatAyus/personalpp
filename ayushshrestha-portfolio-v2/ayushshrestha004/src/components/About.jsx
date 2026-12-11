import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../motion';

gsap.registerPlugin(ScrollTrigger);

export default function About({ photo }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.about-image-wrapper', {
        x: -40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 70%' },
      });

      gsap.from('.about-content > *', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 70%' },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="section about-section" ref={rootRef}>
      <div className="section-content">
        <div className="section-label">
          <span className="label-number">01</span>
          <span className="label-text">About</span>
        </div>

        <div className="about-grid">
          <div className="about-image-wrapper">
            <div className="image-frame">
              <img src={photo} alt="Portrait of Ayush Shrestha, DevOps engineer and full-stack developer from Kathmandu, Nepal" className="about-image" />
            </div>
          </div>

          <div className="about-content">
            <h2 className="section-title">
              Infrastructure and product work
            </h2>
            <div className="about-text">
              <p>
                I'm a <strong>third-year student</strong> at Malpi International College
                focused on{' '}
                <span className="highlight">DevOps, cloud, and networking</span>.
                My internship gave me hands-on experience with server monitoring,
                deployment support, and Linux operations.
              </p>
              <p>
                Alongside that, I build <strong>full-stack products end to end</strong> —
                from PostgreSQL schemas and Express APIs to the React interfaces on top,
                then containerize and ship the whole thing myself.
              </p>
              <p>
                Beyond technology, I'm interested in entrepreneurship and building
                ventures that solve practical problems.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

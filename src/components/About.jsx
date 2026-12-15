import { useEffect, useState } from 'react';
import { CheckCircle2, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

function AnimatedCounter({ target, suffix, active }) {
  const [count, setCount] = useState(target);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!active || prefersReduced) {
      setCount(target);
      return undefined;
    }

    let frameId;
    const duration = 900;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [active, target]);

  return (
    <span className="stat-value">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const { ref, isVisible } = useReveal(0.15);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -(py * 8), y: px * 8 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section id="about" className="section-pad">
      <div
        ref={ref}
        className={`container reveal-item${isVisible ? ' is-visible' : ''}`}
      >
        <div className="about-grid">
          <div
            className="portrait-frame"
            onPointerMove={handlePointerMove}
            onPointerLeave={resetTilt}
            style={{
              transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            }}
          >
            <img
              src={PROFILE.portraitImage}
              alt="Portrait of Allan Ignatius"
              loading="lazy"
            />
          </div>

          <div>
            <div className="section-heading" style={{ marginBottom: '22px' }}>
              <span className="eyebrow">Introduction</span>
              <h2>
                About <span>Me</span>
              </h2>
            </div>

            <p className="about-bio">{PROFILE.bio}</p>

            <ul className="about-highlights">
              {PROFILE.highlights.map((item) => (
                <li key={item} className="about-highlight-item">
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="about-stats">
              {PROFILE.stats.map((stat) => (
                <div key={stat.label} className="stat-card">
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    active={isVisible}
                  />
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="about-cta-row">
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>View CV</span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
              <a href="#skills" className="btn-secondary">
                Explore Skills &amp; Stack
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

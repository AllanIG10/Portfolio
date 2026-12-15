import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Mail, Pause, Play, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import InteractiveSkyCanvas from './InteractiveSkyCanvas';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [rolePaused, setRolePaused] = useState(false);
  const [skyPaused, setSkyPaused] = useState(false);

  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const spotlightRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rolePaused || prefersReduced) return undefined;

    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [rolePaused]);

  const chars = PROFILE.name.split('');

  return (
    <section id="home" ref={heroRef} className="hero-section">
      <div
        ref={bgRef}
        className="hero-bg"
        style={{ backgroundImage: `url(${PROFILE.heroImage})` }}
        aria-hidden="true"
      />
      <div className="hero-overlay" aria-hidden="true" />
      <div ref={spotlightRef} className="hero-spotlight" aria-hidden="true" />

      <InteractiveSkyCanvas
        heroRef={heroRef}
        bgRef={bgRef}
        spotlightRef={spotlightRef}
        paused={skyPaused}
      />

      <div className="container hero-content">
        <div className="hero-badge">
          <span className="hero-badge-dot" aria-hidden="true" />
          <span>Available for Freelance &amp; Engineering Roles</span>
        </div>

        <h1 className="hero-title" aria-label={PROFILE.name}>
          {chars.map((char, idx) => (
            <span
              key={idx}
              className="hero-char"
              style={{ animationDelay: `${idx * 38}ms` }}
              aria-hidden="true"
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>

        <div className="hero-role-row">
          <span>I build &amp; lead as a</span>
          <span className="hero-role-highlight" aria-live="polite">
            {PROFILE.roles[roleIndex]}
          </span>
        </div>

        <div className="hero-role-pills" role="group" aria-label="Select featured discipline">
          {PROFILE.roles.map((role, idx) => (
            <button
              key={role}
              type="button"
              className="hero-role-pill"
              aria-pressed={roleIndex === idx}
              onClick={() => {
                setRoleIndex(idx);
                setRolePaused(true);
              }}
            >
              {role}
            </button>
          ))}
        </div>

        <div className="hero-actions">
          <a href="#portfolio" className="btn-primary">
            <span>View Certificates</span>
            <ArrowDownRight size={17} aria-hidden="true" />
          </a>
          <a href="#contact" className="btn-secondary">
            <Mail size={16} aria-hidden="true" />
            <span>Get in Touch</span>
          </a>
        </div>
      </div>

      <div className="hero-sky-controls">
        <span className="hero-sky-hint">
          <Sparkles size={13} aria-hidden="true" />
          <span>Move cursor or click sky</span>
        </span>
        <button
          type="button"
          className="hero-sky-toggle"
          onClick={() => setSkyPaused((prev) => !prev)}
        >
          {skyPaused ? (
            <>
              <Play size={13} aria-hidden="true" />
              <span>Play sky</span>
            </>
          ) : (
            <>
              <Pause size={13} aria-hidden="true" />
              <span>Pause sky</span>
            </>
          )}
        </button>
      </div>

      <a href="#about" className="hero-scroll-cue" aria-label="Scroll to About section">
        <span>Scroll</span>
        <span className="hero-scroll-line" aria-hidden="true" />
      </a>

      <div className="hero-paper-edge" aria-hidden="true">
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none">
          <path
            d="M0,36 C240,72 480,0 720,36 C960,72 1200,12 1440,36 L1440,72 L0,72 Z"
            fill="var(--bg-primary)"
          />
        </svg>
      </div>
    </section>
  );
}

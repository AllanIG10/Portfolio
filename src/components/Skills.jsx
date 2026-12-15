import { useRef, useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function Skills() {
  const { ref, isVisible } = useReveal(0.18);
  const [activeId, setActiveId] = useState(SKILL_CATEGORIES[0].id);
  const tabRefs = useRef([]);

  const activeCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === activeId) || SKILL_CATEGORIES[0];

  const handleKeyDown = (e, index) => {
    let nextIdx = null;
    if (e.key === 'ArrowRight') nextIdx = (index + 1) % SKILL_CATEGORIES.length;
    if (e.key === 'ArrowLeft')
      nextIdx = (index - 1 + SKILL_CATEGORIES.length) % SKILL_CATEGORIES.length;
    if (e.key === 'Home') nextIdx = 0;
    if (e.key === 'End') nextIdx = SKILL_CATEGORIES.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const nextCat = SKILL_CATEGORIES[nextIdx];
      setActiveId(nextCat.id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section id="skills" className="section-pad">
      <div
        ref={ref}
        className={`container reveal-item${isVisible ? ' is-visible' : ''}`}
      >
        <div className="skills-layout">
          <div>
            <div className="section-heading" style={{ marginBottom: '20px' }}>
              <span className="eyebrow">Capabilities</span>
              <h2>
                Skills &amp; <span>Expertise</span>
              </h2>
            </div>

            <div
              className="tablist-scroller"
              role="tablist"
              aria-label="Skill disciplines"
            >
              {SKILL_CATEGORIES.map((cat, index) => {
                const selected = cat.id === activeId;
                return (
                  <button
                    key={cat.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`skill-tab-${cat.id}`}
                    className="tab-btn"
                    aria-selected={selected}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveId(cat.id)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              aria-labelledby={`skill-tab-${activeCategory.id}`}
              tabIndex={0}
            >
              <p className="skills-summary">{activeCategory.summary}</p>
              <div className="skills-chip-cloud">
                {activeCategory.tools.map((tool) => (
                  <span key={tool} className="skill-chip">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="progress-list" aria-live="polite">
            {activeCategory.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="progress-row-header">
                  <span>{metric.label}</span>
                  <span>{metric.value}%</span>
                </div>
                <div
                  className="progress-track"
                  role="progressbar"
                  aria-label={metric.label}
                  aria-valuenow={metric.value}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="progress-fill"
                    style={{
                      '--target-width': isVisible ? `${metric.value}%` : '0%',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

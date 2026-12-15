import { useRef, useState } from 'react';
import { Briefcase, ChevronDown, ChevronUp, GraduationCap } from 'lucide-react';
import { EDUCATION, LEADERSHIP_EXPERIENCE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

const RESUME_TABS = [
  { id: 'education', label: 'Education', icon: GraduationCap, items: EDUCATION },
  {
    id: 'leadership',
    label: 'Leadership & Roles',
    icon: Briefcase,
    items: LEADERSHIP_EXPERIENCE,
  },
];

export default function Resume() {
  const { ref, isVisible } = useReveal(0.12);
  const [activeTab, setActiveTab] = useState('education');
  const [expandedIds, setExpandedIds] = useState(() => new Set(['btech-cse', 'cse-president']));
  const tabRefs = useRef([]);

  const currentTab =
    RESUME_TABS.find((t) => t.id === activeTab) || RESUME_TABS[0];

  const toggleItem = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const allExpanded = currentTab.items.every((item) => expandedIds.has(item.id));

  const toggleAll = () => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (allExpanded) {
        currentTab.items.forEach((item) => next.delete(item.id));
      } else {
        currentTab.items.forEach((item) => next.add(item.id));
      }
      return next;
    });
  };

  const handleKeyDown = (e, index) => {
    let nextIdx = null;
    if (e.key === 'ArrowRight') nextIdx = (index + 1) % RESUME_TABS.length;
    if (e.key === 'ArrowLeft')
      nextIdx = (index - 1 + RESUME_TABS.length) % RESUME_TABS.length;
    if (e.key === 'Home') nextIdx = 0;
    if (e.key === 'End') nextIdx = RESUME_TABS.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveTab(RESUME_TABS[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section id="resume" className="section-pad section-surface-alt">
      <div
        ref={ref}
        className={`container reveal-item${isVisible ? ' is-visible' : ''}`}
      >
        <div className="section-heading-row">
          <div className="section-heading">
            <span className="eyebrow">Background</span>
            <h2>
              Academic &amp; <span>Resume</span>
            </h2>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
            <div className="filter-tablist" role="tablist" aria-label="Resume sections">
              {RESUME_TABS.map((tab, index) => {
                const Icon = tab.icon;
                const selected = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    tabIndex={selected ? 0 : -1}
                    className="filter-tab-btn"
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                  >
                    <Icon
                      size={14}
                      style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }}
                      aria-hidden="true"
                    />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="btn-secondary"
              onClick={toggleAll}
            >
              {allExpanded ? 'Collapse All' : 'Expand All'}
            </button>
          </div>
        </div>

        <div className="timeline-wrapper" role="tabpanel" aria-label={currentTab.label}>
          {currentTab.items.map((entry) => {
            const isExpanded = expandedIds.has(entry.id);
            return (
              <article key={entry.id} className="timeline-card">
                <div className="timeline-header">
                  <div>
                    <h3>{entry.title}</h3>
                    <div className="timeline-institution">{entry.institution}</div>
                  </div>
                  <span className="timeline-duration">{entry.duration}</span>
                </div>

                <p className="timeline-summary">
                  {isExpanded ? entry.details : entry.summary}
                </p>

                <div className="timeline-tags">
                  {entry.tags.map((tag) => (
                    <span key={tag} className="timeline-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  className="timeline-toggle-btn"
                  aria-expanded={isExpanded}
                  onClick={() => toggleItem(entry.id)}
                >
                  {isExpanded ? (
                    <>
                      <span>Show less</span>
                      <ChevronUp size={15} aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>Read full details</span>
                      <ChevronDown size={15} aria-hidden="true" />
                    </>
                  )}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useRef, useState } from 'react';
import { Award, Eye } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import CertificateModal from './CertificateModal';

const CATEGORIES = ['All', 'Internships', 'Workshops', 'Cloud & AI'];

export default function Portfolio({ selectedItem, onSelectItem }) {
  const { ref, isVisible } = useReveal(0.12);
  const [activeCategory, setActiveCategory] = useState('All');
  const tabRefs = useRef([]);

  const filtered =
    activeCategory === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === activeCategory);

  const handleKeyDown = (e, index) => {
    let nextIdx = null;
    if (e.key === 'ArrowRight') nextIdx = (index + 1) % CATEGORIES.length;
    if (e.key === 'ArrowLeft')
      nextIdx = (index - 1 + CATEGORIES.length) % CATEGORIES.length;
    if (e.key === 'Home') nextIdx = 0;
    if (e.key === 'End') nextIdx = CATEGORIES.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveCategory(CATEGORIES[nextIdx]);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section id="portfolio" className="section-pad section-surface-alt">
      <div
        ref={ref}
        className={`container reveal-item${isVisible ? ' is-visible' : ''}`}
      >
        <div className="section-heading-row">
          <div className="section-heading">
            <span className="eyebrow">Credentials</span>
            <h2>
              Collected <span>Certificates</span>
            </h2>
          </div>

          <div
            className="filter-tablist"
            role="tablist"
            aria-label="Filter certificates by category"
          >
            {CATEGORIES.map((category, index) => {
              const selected = activeCategory === category;
              const count =
                category === 'All'
                  ? CERTIFICATES.length
                  : CERTIFICATES.filter((c) => c.category === category).length;

              return (
                <button
                  key={category}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  className="filter-tab-btn"
                  onClick={() => setActiveCategory(category)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="certificates-grid" role="tabpanel" aria-label={`${activeCategory} certificates`}>
          {filtered.map((item) => (
            <article key={item.id} className="certificate-card">
              <div className="certificate-thumb">
                <img src={item.thumbnail} alt={item.title} loading="lazy" />
                <span className="certificate-count-badge">
                  <Award size={12} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} aria-hidden="true" />
                  {item.certificates.length}{' '}
                  {item.certificates.length === 1 ? 'Certificate' : 'Certificates'}
                </span>
              </div>

              <div className="certificate-body">
                <span className="certificate-issuer">{item.issuer}</span>
                <h3 className="certificate-title">{item.title}</h3>
                <p className="certificate-desc">{item.description}</p>
                <button
                  type="button"
                  className="certificate-open-btn"
                  onClick={() => onSelectItem(item)}
                >
                  <Eye size={16} aria-hidden="true" />
                  <span>Inspect Certificate{item.certificates.length > 1 ? 's' : ''}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <CertificateModal
        item={selectedItem}
        onClose={() => onSelectItem(null)}
      />
    </section>
  );
}

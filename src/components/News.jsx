import { useRef, useState } from 'react';
import { BookOpen, Search } from 'lucide-react';
import { NEWS_ITEMS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import NewsModal from './NewsModal';

const NEWS_CATEGORIES = ['All', 'Leadership', 'Workshops', 'Editorial'];

export default function News({ selectedArticle, onSelectArticle }) {
  const { ref, isVisible } = useReveal(0.1);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(true);
  const tabRefs = useRef([]);

  const filtered = NEWS_ITEMS.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.organization.toLowerCase().includes(q) ||
      item.paragraphs.some((p) => p.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  });

  const visibleItems = showAll ? filtered : filtered.slice(0, 3);

  const handleKeyDown = (e, index) => {
    let nextIdx = null;
    if (e.key === 'ArrowRight') nextIdx = (index + 1) % NEWS_CATEGORIES.length;
    if (e.key === 'ArrowLeft')
      nextIdx = (index - 1 + NEWS_CATEGORIES.length) % NEWS_CATEGORIES.length;
    if (e.key === 'Home') nextIdx = 0;
    if (e.key === 'End') nextIdx = NEWS_CATEGORIES.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setCategory(NEWS_CATEGORIES[nextIdx]);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section id="news" className="section-pad">
      <div
        ref={ref}
        className={`container reveal-item${isVisible ? ' is-visible' : ''}`}
      >
        <div className="section-heading" style={{ marginBottom: '28px' }}>
          <span className="eyebrow">Milestones</span>
          <h2>
            Latest <span>News</span>
          </h2>
        </div>

        <div className="news-controls">
          <div
            className="filter-tablist"
            role="tablist"
            aria-label="Filter news stories"
          >
            {NEWS_CATEGORIES.map((cat, index) => {
              const selected = category === cat;
              return (
                <button
                  key={cat}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  className="filter-tab-btn"
                  onClick={() => setCategory(cat)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="news-search-wrap">
            <Search size={16} aria-hidden="true" />
            <label htmlFor="news-search" className="visually-hidden">
              Search news and milestones
            </label>
            <input
              id="news-search"
              type="search"
              className="news-search-input"
              placeholder="Search milestones or organizations..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        {visibleItems.length === 0 ? (
          <p style={{ paddingBlock: '32px', color: 'var(--text-muted)' }}>
            No stories match &ldquo;{query}&rdquo;. Try clearing your search filter.
          </p>
        ) : (
          <div className="news-grid" role="tabpanel" aria-label={`${category} news`}>
            {visibleItems.map((item) => (
              <article key={item.id} className="news-card">
                <div className="news-thumb">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="news-category-pill">{item.category}</span>
                </div>

                <div className="news-body">
                  <div className="news-meta">
                    <span>{item.date}</span>
                    <span>&bull;</span>
                    <span>{item.readTime}</span>
                  </div>

                  <button
                    type="button"
                    className="news-title-btn"
                    onClick={() => onSelectArticle(item)}
                  >
                    {item.title}
                  </button>

                  <p className="news-excerpt">{item.paragraphs[0]}</p>

                  <button
                    type="button"
                    className="certificate-open-btn"
                    onClick={() => onSelectArticle(item)}
                  >
                    <BookOpen size={15} aria-hidden="true" />
                    <span>Read Story</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {filtered.length > 3 && (
          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? 'Show Fewer Stories' : `Show All ${filtered.length} Stories`}
            </button>
          </div>
        )}
      </div>

      <NewsModal
        article={selectedArticle}
        allArticles={NEWS_ITEMS}
        onSelectArticle={onSelectArticle}
        onClose={() => onSelectArticle(null)}
      />
    </section>
  );
}

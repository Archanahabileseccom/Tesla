import { Link, useParams } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef } from "react";
import clients from "../Data/clients";
import "./OurClients.css";

function ClientLogoCarouselRow({ entries, label, direction }) {
  const viewportRef = useRef(null);
  const firstSetRef = useRef(null);
  const isPausedRef = useRef(false);
  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);
  const isPointerDownRef = useRef(false);

  const updatePausedState = () => {
    isPausedRef.current = isHoveredRef.current || isFocusedRef.current || isPointerDownRef.current;
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    const loopWidth = firstSetRef.current?.offsetWidth;
    if (!viewport || !loopWidth) return undefined;
    viewport.scrollLeft = direction < 0 ? loopWidth : 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let frameId;
    let previousTime;
    const scroll = (time) => {
      if (previousTime !== undefined && !isPausedRef.current) {
        const distance = Math.min(time - previousTime, 40) * 0.032;
        if (direction > 0) {
          viewport.scrollLeft += distance;
          if (viewport.scrollLeft >= loopWidth) viewport.scrollLeft -= loopWidth;
        } else {
          viewport.scrollLeft -= distance;
          if (viewport.scrollLeft <= 0) viewport.scrollLeft += loopWidth;
        }
      }
      previousTime = time;
      frameId = window.requestAnimationFrame(scroll);
    };

    frameId = window.requestAnimationFrame(scroll);
    return () => window.cancelAnimationFrame(frameId);
  }, [direction]);

  const moveCarousel = (direction) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const card = viewport.querySelector(".clients-logo-card");
    const gap = card ? parseFloat(window.getComputedStyle(card.parentElement).columnGap) || 0 : 14;
    const step = (card?.getBoundingClientRect().width || 160) + gap;
    const loopWidth = firstSetRef.current?.offsetWidth || 0;
    let nextPosition = viewport.scrollLeft + direction * step;
    if (loopWidth && nextPosition < 0) {
      nextPosition += loopWidth;
    } else if (loopWidth && nextPosition >= loopWidth) {
      nextPosition -= loopWidth;
    }
    viewport.scrollLeft = nextPosition;
  };

  const renderCards = (isDuplicate = false) => entries.map((entry) => (
    <article
      className="clients-logo-card"
      key={`${entry.rank}-${entry.name}`}
      role="listitem"
    >
      {entry.logo && (
        <div className="clients-logo-card-logos">
          {(Array.isArray(entry.logo) ? entry.logo : [entry.logo]).map((logo) => (
            <img
              className="clients-logo-card-image"
              key={logo}
              src={logo}
              alt={isDuplicate ? "" : `${entry.name} logo`}
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      )}
      <div className="clients-logo-card-copy">
        <h3>{entry.name}</h3>
      </div>
    </article>
  ));

  return (
    <div
      className="clients-carousel-row"
      onMouseEnter={() => { isHoveredRef.current = true; updatePausedState(); }}
      onMouseLeave={() => { isHoveredRef.current = false; updatePausedState(); }}
      onFocusCapture={() => { isFocusedRef.current = true; updatePausedState(); }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          isFocusedRef.current = false;
          updatePausedState();
        }
      }}
      onPointerDown={() => { isPointerDownRef.current = true; updatePausedState(); }}
      onPointerUp={() => { isPointerDownRef.current = false; updatePausedState(); }}
      onPointerCancel={() => { isPointerDownRef.current = false; updatePausedState(); }}
    >
      <button
        className="clients-carousel-control"
        type="button"
        aria-label={`Scroll ${label} left`}
        onClick={() => moveCarousel(-1)}
      >
        <ChevronLeft size={20} aria-hidden="true" />
      </button>
      <div
        className="clients-carousel-viewport"
        ref={viewportRef}
        role="region"
        aria-label={`${label} logos`}
      >
        <div className="clients-carousel-track">
          <div className="clients-carousel-set" ref={firstSetRef} role="list" aria-label={`${label} entries`}>
            {renderCards()}
          </div>
          <div className="clients-carousel-set" role="list" aria-hidden="true">
            {renderCards(true)}
          </div>
          <div className="clients-carousel-set" role="list" aria-hidden="true">
            {renderCards(true)}
          </div>
          <div className="clients-carousel-set" role="list" aria-hidden="true">
            {renderCards(true)}
          </div>
        </div>
      </div>
      <button
        className="clients-carousel-control"
        type="button"
        aria-label={`Scroll ${label} right`}
        onClick={() => moveCarousel(1)}
      >
        <ChevronRight size={20} aria-hidden="true" />
      </button>
    </div>
  );
}

function ClientLogoCarousel({ category }) {
  const rowCount = 3;
  const entriesPerRow = Math.floor(category.entries.length / rowCount);
  const extraEntries = category.entries.length % rowCount;
  const rows = Array.from({ length: rowCount }, (_, index) => {
    const start = index * entriesPerRow + Math.min(index, extraEntries);
    const count = entriesPerRow + (index < extraEntries ? 1 : 0);
    return {
      entries: category.entries.slice(start, start + count),
      label: `${category.label}, row ${index + 1}`,
      direction: index % 2 === 0 ? -1 : 1,
    };
  });

  return (
    <div className="clients-carousel">
      {rows.map((row) => (
        <ClientLogoCarouselRow
          key={row.label}
          entries={row.entries}
          label={row.label}
          direction={row.direction}
        />
      ))}
    </div>
  );
}

function ClientsHero({ category, heading, subtitle, source, eyebrow }) {
  const activeIndex = category ? clients.findIndex((item) => item.slug === category.slug) : -1;
  const previous = activeIndex >= 0 ? clients[(activeIndex + clients.length - 1) % clients.length] : null;
  const next = activeIndex >= 0 ? clients[(activeIndex + 1) % clients.length] : null;

  return (
    <header className="clients-hero">
      {category && (
        <img
          className="clients-hero-photo"
          src={category.heroImage}
          srcSet={`${category.heroImageSmall} 800w, ${category.heroImage} 2000w`}
          sizes="100vw"
          alt={category.heroAlt}
          style={{ objectPosition: category.heroPosition || "center" }}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      )}
      <div className="clients-hero-overlay" aria-hidden="true" />
      <div className="clients-container clients-hero-content">
        <p className="clients-eyebrow">{eyebrow}</p>
        <h1>{heading}</h1>
        <p className="clients-subtitle">{subtitle}</p>
        {source && <p className="clients-source">{source}</p>}
      </div>
      {category && (
        <>
          <div className="clients-hero-controls">
            <Link className="clients-hero-arrow" to={`/our-clients/${previous.slug}`} aria-label={`Previous category: ${previous.label}`}>
              <ChevronLeft size={23} aria-hidden="true" />
            </Link>
            <nav className="clients-hero-pagination" aria-label="Client category slides">
              {clients.map((item, index) => (
                <Link
                  className={`clients-hero-dot${index === activeIndex ? " is-active" : ""}`}
                  key={item.slug}
                  to={`/our-clients/${item.slug}`}
                  aria-label={`Slide ${index + 1}: ${item.label}`}
                  aria-current={index === activeIndex ? "page" : undefined}
                />
              ))}
            </nav>
            <Link className="clients-hero-arrow" to={`/our-clients/${next.slug}`} aria-label={`Next category: ${next.label}`}>
              <ChevronRight size={23} aria-hidden="true" />
            </Link>
          </div>
        </>
      )}
    </header>
  );
}

function ClientCategory({ category }) {
  return (
    <>
      <ClientsHero
        key={category.slug}
        category={category}
        heading={category.heading}
        subtitle={category.heroSubtitle}
        source={category.source}
        eyebrow={`TESLA INNOVATION / OUR CLIENTS / ${category.label.toUpperCase()}`}
      />

      <section className="clients-content clients-container" aria-label={`${category.label} details`}>
        <div className="clients-stats stat-card-grid" aria-label={`${category.label} highlights`}>
          {category.stats.map((stat) => (
            <article className="clients-stat-card" key={stat.label}>
              {stat.value && <strong>{stat.value}</strong>}
              <span>{stat.label}</span>
            </article>
          ))}
        </div>

        <div className="clients-list-heading">
          <div>
            <p className="clients-eyebrow">REFERENCE LIST</p>
            <h2>{category.label}</h2>
          </div>
          <span>{category.entries.length} entries</span>
        </div>

        <ClientLogoCarousel category={category} />

        {category.guide && (
          <aside className="clients-guide">
            <h2>Quick guide</h2>
            <div className="clients-guide-grid">
              {category.guide.map((item) => (
                <p key={item.title}><strong>{item.title}:</strong> {item.text}</p>
              ))}
            </div>
          </aside>
        )}

        <p className="clients-disclaimer">
          This directory presents reference information supplied for this page. Listing an organization here does not indicate a client, partnership, or affiliation with Tesla Innovation. Logos and website links were not supplied.
        </p>
      </section>
    </>
  );
}

function OurClients() {
  const { category: categorySlug } = useParams();
  const category = clients.find((item) => item.slug === categorySlug);

  if (category) {
    return (
      <div className="clients-page">
        <ClientCategory category={category} />
        <nav className="clients-category-nav clients-container" aria-label="Other client categories">
          <h2>Explore other categories</h2>
          <div>
            {clients.filter((item) => item.slug !== category.slug).map((item) => (
              <Link key={item.slug} to={`/our-clients/${item.slug}`}>{item.label}</Link>
            ))}
          </div>
        </nav>
      </div>
    );
  }

  return (
    <div className="clients-page">
      <ClientsHero
        heading="Explore our directory"
        subtitle="Browse the supplied university, engineering, IT, and EV reference lists."
        source="The categories below contain reference information provided for this page."
        eyebrow="TESLA INNOVATION / OUR CLIENTS"
      />
      <section className="clients-content clients-container" aria-label="Client categories">
        <div className="clients-overview-grid">
          {clients.map((item) => (
            <Link className="clients-overview-card" key={item.slug} to={`/our-clients/${item.slug}`}>
              <span>{item.stats[0].value}</span>
              <h2>{item.label}</h2>
              <p>{item.subtitle}</p>
              <strong>View category <span aria-hidden="true">→</span></strong>
            </Link>
          ))}
        </div>
        <p className="clients-disclaimer">
          This directory presents reference information supplied for this page. Listing an organization here does not indicate a client, partnership, or affiliation with Tesla Innovation. Logos and website links were not supplied.
        </p>
      </section>
    </div>
  );
}

export default OurClients;

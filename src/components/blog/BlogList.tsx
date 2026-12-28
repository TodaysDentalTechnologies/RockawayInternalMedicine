import { useEffect, useState, type CSSProperties, type SyntheticEvent } from 'react';
import './blog.css';

export interface BlogListPost {
  href: string;
  title: string;
  excerpt: string;
  category: string;
  /** YYYY-MM-DD. The newest post leads the page. */
  isoDate: string;
  minutes: number;
  image?: string;
}

export type ImageSizes = Record<string, { width: number; height: number }>;

interface Props {
  posts: BlogListPost[];
  /** Real picture sizes, read when the site is built. */
  sizes?: ImageSizes;
}

const slugOf = (name: string) =>
  name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Address of the blog list with one category chosen. */
export const categoryHref = (blogPath: string, category: string) => `${blogPath}#${slugOf(category)}`;

// Each picture keeps its own shape (width / height), so nothing is cut off.
const shape = (size?: { width: number; height: number }) =>
  ({ '--r': size ? Math.round((size.width / size.height) * 10000) / 10000 : 1.3333 }) as CSSProperties;

// Pictures on other websites can't be measured when the site is built, so their
// shape is read as they load.
const readShape = (e: SyntheticEvent<HTMLImageElement>) => {
  const { naturalWidth, naturalHeight } = e.currentTarget;
  if (naturalHeight) e.currentTarget.closest('a')?.style.setProperty('--r', String(naturalWidth / naturalHeight));
};

// "Dec 9, 2026", short enough to share a line with the reading time.
const shortDate = (isoDate: string) =>
  new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

function Meta({ post }: { post: BlogListPost }) {
  return (
    <span className="bl-meta">
      <time dateTime={post.isoDate}>{shortDate(post.isoDate)}</time>
      <span aria-hidden="true">&middot;</span>
      <span>{post.minutes} min read</span>
    </span>
  );
}

export default function BlogList({ posts, sizes = {} }: Props) {
  // The chosen category is kept in the address (#category), so the back button
  // and the category links on the articles both land on the right list.
  const [current, setCurrent] = useState(() => window.location.hash.slice(1));
  useEffect(() => {
    const read = () => setCurrent(window.location.hash.slice(1));
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);

  const categories = [...new Set(posts.map((p) => p.category))].map((name) => ({
    name,
    slug: slugOf(name),
    count: posts.filter((p) => p.category === name).length,
  }));
  const active = categories.find((c) => c.slug === current);
  const shown = active ? posts.filter((p) => p.category === active.name) : posts;
  const lead = shown.reduce((newest, p) => (p.isoDate > newest.isoDate ? p : newest), shown[0]);
  const leadSize = lead.image ? sizes[lead.image] : undefined;
  const rest = shown.filter((p) => p !== lead);

  const choose = (slug: string) => {
    const { pathname, search } = window.location;
    window.history.replaceState(window.history.state, '', pathname + search + (slug && `#${slug}`));
    setCurrent(slug);
  };

  return (
    <div className="bl-root">
      <div className="bl-chips" role="group" aria-label="Blog categories">
        <button type="button" className="bl-chip" aria-pressed={!active} onClick={() => choose('')}>
          All <span className="bl-chip__n">{posts.length}</span>
        </button>
        {categories.map((c) => (
          <button key={c.slug} type="button" className="bl-chip" aria-pressed={c === active} onClick={() => choose(c.slug)}>
            {c.name} <span className="bl-chip__n">{c.count}</span>
          </button>
        ))}
      </div>

      <div className="bl-list">
        <a key={lead.href} href={lead.href} className="bl-feature" style={shape(leadSize)}>
          {lead.image ? (
            <img className="bl-feature__img" src={lead.image} alt={lead.title} {...leadSize} onLoad={leadSize ? undefined : readShape} loading="eager" fetchPriority="high" />
          ) : (
            <span className="bl-feature__img bl-noimg" aria-hidden="true">{lead.category}</span>
          )}
          <div className="bl-feature__text">
            <span className="bl-label">Latest article</span>
            <span className="bl-pill">{lead.category}</span>
            <h2 className="bl-feature__title">{lead.title}</h2>
            <span className="bl-feature__excerpt">{lead.excerpt}</span>
            <Meta post={lead} />
            <span className="bl-feature__btn">Read article</span>
          </div>
        </a>

        <div className="bl-grid">
          {rest.map((post) => {
            const size = post.image ? sizes[post.image] : undefined;
            return (
              <a key={post.href} href={post.href} className="bl-card" style={shape(size)}>
                {post.image ? (
                  <img className="bl-card__img" src={post.image} alt={post.title} {...size} onLoad={size ? undefined : readShape} loading="lazy" decoding="async" />
                ) : (
                  <span className="bl-card__img bl-noimg" aria-hidden="true">{post.category}</span>
                )}
                <div className="bl-card__body">
                  <span className="bl-pill">{post.category}</span>
                  <Meta post={post} />
                  <h3 className="bl-card__title">{post.title}</h3>
                  <span className="bl-card__link">
                    Read article
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}

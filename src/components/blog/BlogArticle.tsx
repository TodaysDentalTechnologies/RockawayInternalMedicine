import type { ReactNode } from 'react';
import { categoryHref, type ImageSizes } from './BlogList';
import './blog.css';

interface Props {
  title: string;
  category: string;
  date: string;
  isoDate: string;
  minutes: number;
  image?: string;
  sizes?: ImageSizes;
  /** Address of the blog list, written the way this site writes its links. */
  blogPath: string;
  /** Shown under the date, for example call and booking buttons. */
  actions?: ReactNode;
  /** The article text. */
  children: ReactNode;
  faqs?: { question: string; answer: string }[];
  /** Shown after the FAQs, before the link back to the list. */
  after?: ReactNode;
}

export default function BlogArticle({ title, category, date, isoDate, minutes, image, sizes = {}, blogPath, actions, children, faqs = [], after }: Props) {
  const categoryLink = categoryHref(blogPath, category);
  return (
    <article className="bl-root bl-article">
      <div className="bl-article__col">
        <nav className="bl-crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <a href={blogPath}>Blog</a>
          <span aria-hidden="true">/</span>
          <a href={categoryLink}>{category}</a>
          <span aria-hidden="true">/</span>
          <span className="bl-crumbs__here" aria-current="page">{title}</span>
        </nav>

        <a className="bl-article__cat" href={categoryLink}>{category}</a>
        <h1 className="bl-article__title">{title}</h1>
        <div className="bl-meta">
          <time dateTime={isoDate}>{date}</time>
          <span aria-hidden="true">&middot;</span>
          <span>{minutes} min read</span>
        </div>
        {actions && <div className="bl-article__actions">{actions}</div>}

        {image && (
          <div className="bl-article__figure">
            <img src={image} alt={title} {...sizes[image]} loading="eager" fetchPriority="high" />
          </div>
        )}

        <div className="bl-body">{children}</div>

        {faqs.length > 0 && (
          <section className="bl-faqs">
            <h2>Frequently Asked Questions</h2>
            {faqs.map((f) => (
              <details key={f.question} className="bl-faq">
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </section>
        )}

        {after}

        <a className="bl-back" href={blogPath}>&larr; Back to all articles</a>
      </div>
    </article>
  );
}

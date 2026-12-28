import { Fragment, type JSX } from 'react'
import { getPost, posts } from '../../data/blog'
import { getService } from '../../data/services'
import { ArrowRight, Calendar, Activity } from '../icons'
import BlogArticle from '../blog/BlogArticle'
import type { ImageSizes } from '../blog/BlogList'
import ReadyCta from '../ReadyCta'
import CallMenu from '../CallMenu'

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return `${MONTHS[m - 1]} ${d}, ${y}`
}

const RICH_LINK = { color: 'var(--olive-deep)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '3px' }

// Renders inline [text](/path) markers in the body copy as real links.
function renderRichText(text: string) {
  const re = /\[([^\]]+)\]\(([^)]+)\)/g
  const out: Array<string | JSX.Element> = []
  let last = 0
  let k = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const [, label, url] = m
    out.push(
      url.startsWith('/') ? (
        <a key={k++} href={url} style={RICH_LINK}>
          {label}
        </a>
      ) : (
        <a key={k++} href={url} style={RICH_LINK} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      ),
    )
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

export default function BlogPostPage({ slug, imageSizes }: { slug: string; imageSizes?: ImageSizes }) {
  const post = getPost(slug)

  if (!post) {
    return (
      <section style={{ background: 'var(--bg)', padding: 'clamp(120px,22vh,200px) 0', textAlign: 'center' }}>
        <div style={{ maxWidth: 560, margin: '0 auto', padding: '0 clamp(18px,4vw,48px)' }}>
          <h1 style={{ fontFamily: "'Fraunces',serif", fontWeight: 400, fontSize: 'clamp(32px,5vw,52px)' }}>Article not found</h1>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--ink-soft)', marginTop: 14 }}>
            That article doesn’t exist. Browse the rest of our health library instead.
          </p>
          <a href="/blog" style={{ display: 'inline-block', marginTop: 22, color: 'var(--olive-deep)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 3 }}>
            ← Back to the blog
          </a>
        </div>
      </section>
    )
  }

  const related = post.relatedServiceSlug ? getService(post.relatedServiceSlug) : undefined
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3)

  // Most summaries repeat the first lines of the article; the others are shown above it.
  const plainIntro = (post.intro[0] ?? '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  const showSummary = !plainIntro.startsWith(post.excerpt.slice(0, 60))

  return (
    <section style={{ background: 'var(--bg)', paddingBottom: 'clamp(64px,9vw,110px)' }}>
      <BlogArticle
        title={post.title}
        category={post.category}
        date={formatDate(post.date)}
        isoDate={post.date}
        minutes={post.readMinutes}
        image={post.img}
        sizes={imageSizes}
        blogPath="/blog"
        faqs={post.faqs.map((f) => ({ question: f.q, answer: f.a }))}
        actions={
          <>
            <button
              onClick={() => window.location.assign('/contact')}
              className="rim-cta"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                background: 'var(--olive-deep)',
                color: 'var(--on-olive)',
                padding: '15px 26px',
                borderRadius: 999,
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              <Calendar size={17} /> Book an appointment
            </button>
            <CallMenu
              label="Call an office"
              triggerClassName="rim-outline-btn"
              triggerStyle={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 9,
                border: '1px solid var(--line)',
                background: 'var(--card)',
                color: 'var(--ink)',
                padding: '15px 22px',
                borderRadius: 999,
                fontSize: 15,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            />
          </>
        }
        after={
          related && (
            <div
              className="reveal"
              style={{
                position: 'relative',
                overflow: 'hidden',
                marginTop: 'clamp(36px,5vw,52px)',
                borderRadius: 22,
                border: '1px solid rgba(255,255,255,.55)',
                background: 'linear-gradient(135deg, rgba(179,209,187,.5), rgba(134,168,148,.24))',
                boxShadow: '0 34px 70px -48px rgba(28,74,44,.55)',
                padding: 'clamp(26px,3.6vw,42px)',
              }}
            >
              <span
                aria-hidden="true"
                style={{ position: 'absolute', right: -60, top: -60, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle at 40% 40%, rgba(255,255,255,.35), transparent 68%)', pointerEvents: 'none' }}
              />
              <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 11, fontFamily: "'DM Mono',monospace", fontSize: 11.5, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--olive-deep)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36, borderRadius: 11, background: 'rgba(46,107,67,.16)', color: 'var(--olive-deep)' }}>
                  <Activity size={18} />
                </span>
                Ready when you are
              </span>
              <h3 style={{ position: 'relative', fontFamily: "'Fraunces',serif", fontWeight: 400, fontSize: 'clamp(25px,3vw,36px)', lineHeight: 1.08, letterSpacing: '-.01em', marginTop: 16 }}>
                Let’s manage it together.
              </h3>
              <p style={{ position: 'relative', fontSize: 'clamp(15px,1.5vw,17px)', lineHeight: 1.62, color: 'var(--ink-soft)', marginTop: 12, maxWidth: '52ch' }}>
                {related.body}
              </p>
              <div style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 26 }}>
                <a
                  href={`/services/${related.slug}`}
                  className="rim-cta"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 9, background: 'var(--olive-deep)', color: 'var(--on-olive)', padding: '14px 24px', borderRadius: 999, fontSize: 14.5, fontWeight: 600, textDecoration: 'none' }}
                >
                  Explore {related.title} <ArrowRight size={15} />
                </a>
                <a
                  href="/contact"
                  className="rim-outline-btn"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 9, border: '1.5px solid var(--olive)', background: 'transparent', color: 'var(--olive-deep)', padding: '14px 22px', borderRadius: 999, fontSize: 14.5, fontWeight: 600, textDecoration: 'none' }}
                >
                  Book an appointment
                </a>
              </div>
            </div>
          )
        }
      >
        {showSummary && <p>{post.excerpt}</p>}
        {post.intro.map((p, i) => (
          <p key={`intro-${i}`}>{renderRichText(p)}</p>
        ))}
        {post.sections.map((sec) => (
          <Fragment key={sec.heading}>
            <h2>{sec.heading}</h2>
            {sec.paragraphs.map((p, i) => (
              <p key={i}>{renderRichText(p)}</p>
            ))}
          </Fragment>
        ))}
        {post.disclaimer && (
          <p
            className="reveal"
            style={{
              fontSize: 13.5,
              lineHeight: 1.6,
              color: 'var(--ink-soft)',
              fontStyle: 'italic',
              marginTop: 'clamp(32px,4vw,44px)',
              paddingLeft: 16,
              borderLeft: '3px solid var(--sage)',
            }}
          >
            {post.disclaimer}
          </p>
        )}
      </BlogArticle>

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 clamp(18px,4vw,48px)' }}>
        {/* More from the blog */}
        {more.length > 0 && (
          <div style={{ marginTop: 'clamp(48px,7vw,84px)' }}>
            <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 11.5, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--ink-soft)' }}>
              More from the blog
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16 }}>
              {more.map((m) => (
                <a
                  key={m.slug}
                  href={`/blog/${m.slug}`}
                  className="rim-outline-btn"
                  style={{
                    border: '1px solid var(--line)',
                    background: 'var(--card)',
                    color: 'var(--ink)',
                    borderRadius: 999,
                    padding: '10px 18px',
                    fontSize: 14,
                    fontWeight: 500,
                    textDecoration: 'none',
                  }}
                >
                  {m.title}
                </a>
              ))}
              <a
                href="/blog"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '10px 6px', fontSize: 14, fontWeight: 600, color: 'var(--olive-deep)', textDecoration: 'none' }}
              >
                View all <ArrowRight size={14} />
              </a>
            </div>
          </div>
        )}

        <ReadyCta />
      </div>
    </section>
  )
}

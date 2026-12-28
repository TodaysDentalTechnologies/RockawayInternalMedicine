import { posts } from '../../data/blog'
import BlogList, { type ImageSizes } from '../blog/BlogList'

const list = posts.map((p) => ({
  href: `/blog/${p.slug}`,
  title: p.title,
  excerpt: p.excerpt,
  category: p.category,
  isoDate: p.date,
  minutes: p.readMinutes,
  image: p.img,
}))

export default function BlogPage({ imageSizes }: { imageSizes?: ImageSizes }) {
  return (
    <section style={{ background: 'var(--bg2)', paddingTop: 'clamp(104px,15vh,152px)' }}>
      <div style={{ padding: '0 clamp(18px,4vw,48px)' }}>
        {/* Hero intro */}
        <div className="reveal" style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              fontFamily: "'DM Mono',monospace",
              fontSize: 12.5,
              letterSpacing: '.28em',
              textTransform: 'uppercase',
              color: 'var(--olive)',
            }}
          >
            <span style={{ width: 22, height: 1.5, background: 'var(--olive)' }} />
            Health blog
            <span style={{ width: 22, height: 1.5, background: 'var(--olive)' }} />
          </span>
          <h1
            style={{
              fontFamily: "'Fraunces',serif",
              fontWeight: 400,
              fontSize: 'clamp(40px,6vw,72px)',
              lineHeight: 1.02,
              letterSpacing: '-.015em',
              marginTop: 18,
            }}
          >
            Health tips and advice from <em style={{ fontStyle: 'italic', color: 'var(--olive)' }}>our doctors.</em>
          </h1>
          <p style={{ fontSize: 'clamp(15px,1.5vw,18px)', lineHeight: 1.65, color: 'var(--ink-soft)', marginTop: 22 }}>
            Plain-language guides on the conditions we treat and the choices that keep you healthy — written by our care team.
          </p>
        </div>
      </div>

      <div className="bl-section">
        <BlogList posts={list} sizes={imageSizes} />
      </div>
    </section>
  )
}

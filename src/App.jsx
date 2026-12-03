import { useEffect, useRef, useState } from 'react'
import { company, nav, hero, marquee, works, services, partners, subsidiary, channels } from './data/content'

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Nav() {
  return (
    <header className="nav">
      <a href="#top" className="nav__logo">
        STUDIO <span>CACTUS</span>
      </a>
      <nav className="nav__links">
        {nav.map((n) => (
          <a key={n.href} href={n.href}>{n.label}</a>
        ))}
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__glow" />
      <p className="eyebrow">{hero.eyebrow}</p>
      <h1 className="hero__title">
        {hero.titleLines.map((l) => (
          <span className="line" key={l}><span>{l}</span></span>
        ))}
      </h1>
      <p className="hero__sub">{hero.sub}</p>
      <div className="hero__actions">
        <a className="btn btn--primary" href={hero.ctaSecondary.href}>{hero.ctaSecondary.label} →</a>
      </div>
    </section>
  )
}

function Marquee() {
  const items = [...marquee, ...marquee]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {items.map((m, i) => (
          <span className="marquee__item" key={i}>{m}</span>
        ))}
      </div>
    </div>
  )
}

function About() {
  return (
    <section className="about" id="about">
      <div className="reveal">
        <p className="eyebrow">ABOUT</p>
        <h2 className="h2" style={{ marginTop: 16 }}>
          <span className="serif">Since</span> 2010
        </h2>
      </div>
      <div className="reveal">
        <p className="about__body">{company.intro}</p>
        <div className="about__meta">
          <div><b>{company.legalName}</b>상호</div>
          <div><b>{company.founded}</b>설립</div>
        </div>
      </div>
    </section>
  )
}

function Poster({ work }) {
  return (
    <div className={`poster${work.posterFit === 'logo' ? ' poster--logo' : ''}`}>
      {work.poster ? <img src={work.poster} alt={`${work.title} 포스터`} /> : <span>POSTER</span>}
    </div>
  )
}

function Synopsis({ text }) {
  const ref = useRef(null)
  const [open, setOpen] = useState(false)
  const [clamped, setClamped] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const check = () => {
      if (!open) setClamped(el.scrollHeight > el.clientHeight + 1)
    }
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [open, text])

  return (
    <>
      <p ref={ref} className={`work__synopsis${open ? ' is-open' : ''}`}>{text}</p>
      {(clamped || open) && (
        <button type="button" className="work__more" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? '접기' : '더보기'}
        </button>
      )}
    </>
  )
}

function Works() {
  return (
    <section className="works" id="works">
      <div className="works__head reveal">
        <p className="eyebrow">SELECTED WORKS</p>
        <h2 className="h2" style={{ marginTop: 16 }}>
          주요 프로그램
        </h2>
        <p>공중파, 케이블, 종편을 넘나들며 제작한 대표작입니다.</p>
      </div>
      <div className="works__list">
        {works.map((w) => (
          <article className="work reveal" key={w.title}>
            <Poster work={w} />
            <div>
              <div className="work__meta">{w.genre} · {w.period || w.year}{w.episodes && ` · ${w.episodes}`}</div>
              <p className="work__channel">{w.channel}</p>
              <h3 className="work__title">〈{w.title}〉</h3>
              <p className="work__sub">{w.role}</p>
              {w.synopsis && <Synopsis text={w.synopsis} />}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Channels() {
  return (
    <section id="channels">
      <div className="reveal">
        <p className="eyebrow">YOUTUBE ORIGINALS</p>
        <h2 className="h2" style={{ marginTop: 16 }}>
          화면을 넘어 <span className="serif">online</span>에서도
        </h2>
      </div>
      <div className="channels">
        {channels.map((c) => (
          <article className="channel reveal" key={c.title}>
            <div className="channel__frame">
              {c.banner ? (
                <img src={c.banner} alt={`${c.title} 채널 배너`} loading="lazy" />
              ) : (
                <div className="channel__text">{c.title}</div>
              )}
            </div>
            <div className="channel__info">
              <span className="channel__play" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
              </span>
              <h3>{c.title}</h3>
              {c.href && (
                <a className="channel__link" href={c.href} target="_blank" rel="noreferrer">
                  채널 보기 ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services">
      <div className="reveal">
        <p className="eyebrow">WHAT WE DO</p>
        <h2 className="h2" style={{ marginTop: 16 }}>제작 분야</h2>
      </div>
      <div className="services__list">
        {services.map((s) => (
          <div className="service reveal" key={s.name}>
            <h3 className="service__name">{s.name}</h3>
            <p className="service__desc">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Subsidiary() {
  return (
    <section className="subsidiary" id="subsidiary">
      <div className="reveal">
        <p className="eyebrow">SUBSIDIARY</p>
        <h2 className="h2" style={{ marginTop: 16 }}>{subsidiary.name}</h2>
        <p className="subsidiary__desc">{subsidiary.desc}</p>
      </div>
      <div className="plate reveal">
        <img src={subsidiary.logo} alt={`${subsidiary.name} 로고`} />
      </div>
    </section>
  )
}

function Partners() {
  const items = [...partners, ...partners, ...partners, ...partners]
  return (
    <section className="partners" id="partners" aria-label="함께한 방송사">
      <p className="eyebrow">PARTNERS</p>
      <div className="partners__flow">
        <div className="partners__track">
          {items.map((p, i) => (
            <span key={i}>{p}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <span className="plate plate--sm"><img src={company.logo} alt={company.legalName} /></span>
      <div className="footer__info">
        <address className="footer__contact">
          <dl>
            <div>
              <dt>Address :</dt>
              <dd>{company.address}</dd>
            </div>
            <div>
              <dt>Email :</dt>
              <dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
            </div>
            <div>
              <dt>Tel :</dt>
              <dd><a href={`tel:${company.tel}`}>{company.tel}</a></dd>
            </div>
          </dl>
        </address>
        <ul className="footer__companies">
          {company.businessNumbers.map((b) => (
            <li key={b.number}>
              <strong>{b.name}</strong>
              <span>대표 : {b.ceo}</span>
              <span>사업자등록번호 : {b.number}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="footer__copy">© 2026 {company.legalName}</p>
    </footer>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Works />
        <Subsidiary />
        <Channels />
        <Services />
        <Partners />
      </main>
      <Footer />
    </>
  )
}

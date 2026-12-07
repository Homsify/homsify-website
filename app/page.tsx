import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroCarousel from "@/components/HeroCarousel";
import SeasonBand from "@/components/SeasonBand";
import QuoteForm from "@/components/QuoteForm";
import Reveal from "@/components/Reveal";
import {
  company, hero, about, sectors, process, projects,
  cities, testimonials, faqs, serviceGroups,
} from "@/content/site";

const Tick = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
    <path d="M2 8l4 4 7-9" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

export default function Home() {
  return (
    <>
      <Header />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="hero">
        <HeroCarousel />
        <div className="hero__scrim" />
        <div className="hero__in">
          <p className="eyebrow eyebrow--light">{hero.eyebrow}</p>
          <h1 className="hero__title" dangerouslySetInnerHTML={{ __html: hero.titleHtml }} />
          <p className="hero__sub">{hero.subtitle}</p>
          <div className="hero__actions">
            <Link className="btn" href={hero.ctaPrimary.href}>{hero.ctaPrimary.label}</Link>
            <Link className="btn btn--outline-light" href={hero.ctaSecondary.href}>{hero.ctaSecondary.label}</Link>
          </div>
        </div>
      </section>

      <div className="statbar">
        <div className="statbar__in">
          {hero.stats.map(s => (
            <div className="statbar__item" key={s.label}><b>{s.value}</b><small>{s.label}</small></div>
          ))}
        </div>
      </div>

      {/* ── ABOUT ────────────────────────────────────────────── */}
      <section className="sec" id="about">
        <div className="wrap">
          <div className="split">
            <Reveal>
              <div className="frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={about.image} alt={about.imageAlt} loading="lazy" decoding="async" />
              </div>
            </Reveal>
            <Reveal>
              <p className="eyebrow">{about.eyebrow}</p>
              <h2 className="dsp" style={{ marginTop: 16 }}
                dangerouslySetInnerHTML={{ __html: about.title }} />
              <p className="lede" style={{ marginTop: 22 }}>{about.body}</p>
              <ul className="ticks">
                {about.points.map(p => <li key={p}><Tick />{p}</li>)}
              </ul>
              <Link className="btn btn--outline" href="#quote" style={{ marginTop: 30 }}> Get Your Free On-Site Quote</Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SEASON BAND ──────────────────────────────────────── */}
      <SeasonBand />

      {/* ── SERVICES ─────────────────────────────────────────── */}
      <section className="sec" id="services">
        <div className="wrap">
          <div className="sec__head">
            <div>
              <p className="eyebrow">What we do</p>
              <h2 className="dsp" style={{ marginTop: 16 }}>23 Property Services.<br />One Trusted Partner.</h2>
            </div>
            <p className="lede">
              Access 23 home renovation, property repair and maintenance services across Ontario under one contract. 
              From kitchen and bathroom remodeling to flooring and snow removal, 
              every project comes with one dedicated project manager and one consolidated invoice.
            </p>
          </div>
          {serviceGroups.map(g => (
            <div className="svcgroup" key={g.id}>
              <div className="svcgroup__label">
                <h3>{g.title}</h3><span>{g.note}</span>
              </div>
              <div className="svclist">
                {g.services.map(s => (
                  <Link className="svc" href={`/services/${s.slug}`} key={s.slug}>
                    <span className="svc__code">{s.code}</span>
                    <span className="svc__name">{s.name}</span>
                    <span className="svc__desc">{s.short}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTORS ──────────────────────────────────────────── */}
      <section className="sec rule-t" id="sectors">
        <div className="wrap">
          <div className="sec__head">
            <div>
              <p className="eyebrow">Who we serve</p>
              <h2 className="dsp" style={{ marginTop: 16 }}>Property Services for <br />Every Building Owner & Manager </h2>
            </div>
            <p className="lede">
              From residential renovations and property maintenance to commercial and public-sector projects, 
              every job is handled by fully insured, WSIB-covered crews committed to quality, safety and reliable service across Ontario.
            </p>
          </div>
          <div className="sectors">
            {sectors.map(s => (
              <article className="sector" key={s.slug}>
                <div className="sector__img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.image} alt={`${s.title} project`} loading="lazy" decoding="async" />
                </div>
                <div className="sector__body">
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <ul>{s.points.map(p => <li key={p}>{p}</li>)}</ul>
                  <Link className="sector__link" href="#quote"> Get a {s.title} quote →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ──────────────────────────────────────────── */}
      <section className="sec" id="process">
        <div className="wrap">
          <div className="sec__head">
            <div>
              <p className="eyebrow">Our Process</p>
              <h2 className="dsp" style={{ marginTop: 16 }}>How Does Homsify Work?<br />Our 4-Step Contractor Process. </h2>
            </div>
            <p className="lede">
              From minor home repairs to large-scale commercial and municipal projects, every job follows a consistent process focused on clear communication, 
              reliable scheduling, quality workmanship and a two-year written warranty. 
            </p>
          </div>
          <div className="steps">
            {process.map(s => (
              <Reveal className="step" key={s.n}>
                <div className="step__n">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── WORK ─────────────────────────────────────────────── */}
      <section className="sec rule-t" id="work">
        <div className="wrap">
          <div className="sec__head">
            <div>
              <p className="eyebrow">Our Work</p>
              <h2 className="dsp" style={{ marginTop: 16 }}>Our Renovation & Property Maintenance Projects </h2>
            </div>
            <p className="lede">
               See completed Homsify projects in London, Windsor, Kitchener, Sarnia and Chatham-Kent, 
              from century-home renovations to retail plaza parking lots and municipal accessibility retrofits.
            </p>
          </div>
          <div className="work">
            {projects.map(p => (
              <article className="proj" key={p.title}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.title} loading="lazy" decoding="async" />
                <div className="proj__meta">
                  <p className="eyebrow eyebrow--light">{p.sector}</p>
                  <h3>{p.title}</h3>
                  <p>{p.location}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────── */}
      <section className="sec">
        <div className="wrap">
          <div className="quotes">
            {testimonials.map(t => (
              <figure className="quote" key={t.name}>
                <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption><b>{t.name}</b>{t.role}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-sec" id="faq">
        <div className="faq-wrap">
          <h2 className="faq-heading">Frequently Asked Questions</h2>
          <div className="faq-list">
              {faqs.map((item, idx) => (
               <details key={idx} className="faq-item">
                  <summary>{item.q}</summary>
                 <p className="faq-item__answer">{item.a}</p>
              </details>
              ))}
          </div>
         </div>
      </section>

      {/* ── WHERE WE WORK ────────────────────────────────────── */}
      <section className="sec places" id="areas">
        <div className="wrap">
          <div className="places__in">
            <div>
              <p className="eyebrow">Service Areas</p>
              <h2 className="dsp" style={{ marginTop: 16 }}>Property Renovation & Maintenance Services Across Ontario </h2>
              <p className="lede" style={{ marginTop: 22 }}>
                Get reliable home renovation, property repair and maintenance services across Southwestern Ontario, 
                including London, Windsor, Kitchener, Sarnia and Chatham-Kent. Larger commercial and public-sector projects are also available
                province-wide. Call 226-386-4012 to confirm service availability in your area
              </p>
              <Link className="btn btn--outline" href="#quote" style={{ marginTop: 28 }}>Check my address</Link>
            </div>
            <div className="places__list">
              {cities.map(c => (
                <div className="city" key={c.name}><b>{c.name}</b><span>{c.note}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <QuoteForm />
      <Footer />
    </>
  );
}

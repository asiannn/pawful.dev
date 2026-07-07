import { BootlegBanner } from './_components/bootleg-banner';
import { BootlegFooter } from './_components/footer';
import { BootlegNav } from './_components/nav';
import { BootlegTicker } from './_components/ticker';
import { ABOUT, EXPERIENCE, TECH_STACK } from '@/lib/content';
import { SITE } from '@/lib/site';

function TimelineEvent({
  when,
  what,
  where,
  p,
}: {
  when: string;
  what: string;
  where: string;
  p: string;
}) {
  return (
    <div className="ev">
      <div className="when">{when}</div>
      <div className="what">{what}</div>
      <div className="where">{where}</div>
      <p>{p}</p>
    </div>
  );
}

export default function HomePage() {
  const { person, compare } = SITE;

  return (
    <>
      <BootlegBanner />
      <BootlegNav />
      <BootlegTicker />
      <main>
        <section className="page">
          <div className="wrap">
            <div className="hero-2">
              <div>
                <div className="kicker reveal">
                  <span className="dia">◆</span> Portfolio · Bootleg Clone
                </div>
                <h1 className="hero-mark reveal" style={{ fontSize: 'clamp(52px, 9vw, 108px)' }}>
                  <span style={{ display: 'block' }}>
                    Hi, I&apos;m <em>{person.firstName}</em>.
                  </span>
                </h1>
                <p className="page-lead reveal d2" style={{ marginTop: 20 }}>
                  aka <strong style={{ color: 'var(--gold)' }}>{person.alias}</strong> · {person.tagline} Based in{' '}
                  {person.location}. Shameless bootleg of{' '}
                  <a href={person.realSiteHref} target="_blank" rel="noopener noreferrer">
                    {person.realSiteLabel}
                  </a>{' '}
                  wearing tame.gg&apos;s outfit.
                </p>
                <div className="reveal d3" style={{ display: 'flex', gap: 10, marginTop: 28, flexWrap: 'wrap' }}>
                  <a className="btn btn-primary glow mag" href="#contact">
                    Say Hello →
                  </a>
                  <a className="btn btn-ghost mag" href={person.realSiteHref} target="_blank" rel="noopener noreferrer">
                    See the real site ↗
                  </a>
                </div>
              </div>

              <div className="glass glass-glare now-w reveal d2">
                <div className="now-h">
                  <span className="t">Status</span>
                  <span className={`status ${person.statusClass}`} style={{ padding: '6px 11px' }}>
                    <i /> {person.statusLabel}
                  </span>
                </div>
                <div className="now-row">
                  <span className="ic">🎭</span>
                  <div>
                    <div className="k">Bootleg tier</div>
                    <div className="v">Deliberately obvious</div>
                  </div>
                  <span className="meta">S+ tier</span>
                </div>
                <div className="now-row">
                  <span className="ic">🎨</span>
                  <div>
                    <div className="k">Design source</div>
                    <div className="v">tame.gg portal.css</div>
                  </div>
                  <span className="meta">stolen</span>
                </div>
                <div className="now-row">
                  <span className="ic">🚫</span>
                  <div>
                    <div className="k">Excluded routes</div>
                    <div className="v">/stats · /utilities/benchmark</div>
                  </div>
                  <span className="meta">nope</span>
                </div>
              </div>
            </div>

            <div className="grouphead reveal">
              <span className="di">◇</span>
              <h2>
                Side by <em>side</em>
              </h2>
              <span className="meta">for transparency</span>
            </div>
            <div className="bootleg-compare reveal">
              <div className="card">
                <h4>{compare.originalLabel}</h4>
                <div className="orig">
                  {compare.originalName}
                  <em>{compare.originalTld}</em>
                </div>
                <p style={{ color: 'var(--muted)', marginTop: 10, fontSize: 14 }}>{compare.originalNote}</p>
              </div>
              <div className="card">
                <h4>{compare.bootlegLabel}</h4>
                <div className="fake">
                  {compare.bootlegName}
                  <em>{compare.bootlegTld}</em>
                </div>
                <p style={{ color: 'var(--muted)', marginTop: 10, fontSize: 14 }}>{compare.bootlegNote}</p>
              </div>
            </div>

            <div className="grouphead reveal" id="about">
              <span className="di">◇</span>
              <h2>
                About <em>Me</em>
              </h2>
              <span className="meta">cloned copy</span>
            </div>
            <div className="cards c2">
              {ABOUT.map((text, i) => (
                <div key={i} className="card pop" style={{ padding: 24 }}>
                  <div className="ctype">{i === 0 ? 'Who' : 'Focus'}</div>
                  <h3>
                    {i === 0 ? (
                      person.name
                    ) : (
                      <>
                        Infra &amp; <em>ops</em>
                      </>
                    )}
                  </h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>

            <div className="grouphead reveal" id="stack">
              <span className="di">◇</span>
              <h2>
                Tech <em>Stack</em>
              </h2>
              <span className="meta">{TECH_STACK.length} tools</span>
            </div>
            <div className="card pop reveal" style={{ padding: 24 }}>
              <div className="stack-grid">
                {TECH_STACK.map((t) => (
                  <span key={t} className="badge">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="grouphead reveal" id="experience">
              <span className="di">◇</span>
              <h2>
                Experi<em>ence</em>
              </h2>
              <span className="meta">{EXPERIENCE.length} roles</span>
            </div>
            <div className="tl reveal">
              {EXPERIENCE.map((ev) => (
                <TimelineEvent key={ev.when + ev.what} {...ev} />
              ))}
            </div>

            <div className="grouphead reveal" id="contact">
              <span className="di">◇</span>
              <h2>
                Get In <em>Touch</em>
              </h2>
              <span className="meta">collaborations</span>
            </div>
            <div className="card pop reveal" style={{ padding: 28 }}>
              <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.65, maxWidth: '60ch' }}>
                {person.contactLead}
              </p>
              <div style={{ marginTop: 22, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a className="btn btn-primary mag" href={`mailto:${person.email}`}>
                  Email {person.firstName} →
                </a>
                <a className="btn btn-ghost mag" href={person.realSiteHref} target="_blank" rel="noopener noreferrer">
                  {person.realSiteLabel} ↗
                </a>
              </div>
            </div>
          </div>
        </section>
        <BootlegFooter />
      </main>
    </>
  );
}

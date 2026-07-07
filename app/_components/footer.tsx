import { SITE } from '@/lib/site';

export function BootlegFooter() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <div>
              <span className="mark">
                {SITE.brand}
                <em>{SITE.brandTld}</em>
              </span>
            </div>
            <p>{SITE.footerTagline}</p>
          </div>
          <div className="foot-cols">
            <div className="foot-col">
              <h4>Originals</h4>
              {SITE.originals.map((o) => (
                <a key={o.href} href={o.href} target="_blank" rel="noopener noreferrer">
                  {o.label} ↗
                </a>
              ))}
            </div>
            <div className="foot-col">
              <h4>Stolen from</h4>
              {SITE.stolenFrom.map((o) => (
                <a key={o.href} href={o.href} target="_blank" rel="noopener noreferrer">
                  {o.label} ↗
                </a>
              ))}
            </div>
            <div className="foot-col">
              <h4>Excluded</h4>
              <span style={{ display: 'block', color: 'var(--muted)', fontSize: 14.5, marginBottom: 12 }}>
                /stats (not cloned)
              </span>
              <span style={{ display: 'block', color: 'var(--muted)', fontSize: 14.5, marginBottom: 12 }}>
                /utilities/benchmark (not cloned)
              </span>
            </div>
          </div>
        </div>
        <div className="foot-bot">
          <span>
            © {new Date().getFullYear()} {SITE.domain} bootleg · parody / fan site
          </span>
          <span>{SITE.est}</span>
        </div>
      </div>
    </footer>
  );
}

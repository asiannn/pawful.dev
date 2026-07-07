import { TICKER } from '@/lib/content';

export function BootlegTicker() {
  return (
    <div className="pticker" role="marquee" aria-label="Bootleg disclaimer ticker">
      <div className="wrap pticker-wrap">
        <span className="pticker-eyebrow" aria-hidden="true">
          <i />
          Bootleg
        </span>
        <div className="pticker-viewport">
          <div className="pticker-track">
            <TickerRow items={TICKER} />
            <TickerRow items={TICKER} ariaHidden />
          </div>
        </div>
      </div>
    </div>
  );
}

function TickerRow({
  items,
  ariaHidden,
}: {
  items: typeof TICKER;
  ariaHidden?: boolean;
}) {
  return (
    <div className="pticker-row" aria-hidden={ariaHidden || undefined}>
      {items.map((it) => (
        <span className="pticker-item" key={it.id}>
          <span className="pticker-dot" aria-hidden="true">
            ◆
          </span>
          {it.text}
        </span>
      ))}
    </div>
  );
}

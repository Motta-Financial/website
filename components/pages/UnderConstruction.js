import Link from 'next/link';

export default function UnderConstruction() {
  return (
    <main className="motta-soon">
      <div className="motta-soon__inner">
        <span className="motta-soon__logo">
          <img
            src="/assets/img/alfred/alfred-logo.png"
            alt="ALFRED Ai"
            width={806}
            height={360}
          />
        </span>

        <span className="motta-soon__pill">
          <span className="motta-soon__dot" aria-hidden="true" />
          Coming soon
        </span>

        <h1 className="motta-soon__title">Partner Portal</h1>
        <p className="motta-soon__sub">
          ALFRED is hard at work building something great for our referral
          partners, attorneys, and financial advisors. Check back soon.
        </p>

        <div className="motta-soon__actions">
          <Link href="/login" className="motta-soon__btn motta-soon__btn--primary">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Back to login
          </Link>
          <Link href="/contact" className="motta-soon__btn motta-soon__btn--ghost">
            Get in touch
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </Link>
        </div>

        <p className="motta-soon__foot">
          Powered by <strong>ALFRED Ai</strong> &middot;{' '}
          <Link href="/">Motta Financial</Link>
        </p>
      </div>
    </main>
  );
}

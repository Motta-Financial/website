import Link from 'next/link';
import { HUB_CLIENT_LOGIN_URL, HUB_LOGIN_URL } from '@/lib/hub';

// The Hub login screen offers both the team sign-in and the client portal,
// so Client and Team both hand off there.
const PORTALS = [
  {
    id: 'client',
    label: 'Client',
    description: 'Documents, messages, and tax information.',
    href: HUB_CLIENT_LOGIN_URL,
    external: true,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    id: 'partner',
    label: 'Partner',
    description: 'Referral partners, attorneys, and advisors.',
    href: '/partners',
    external: false,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: 'team',
    label: 'Team',
    description: 'Motta Financial staff and internal operations.',
    href: HUB_LOGIN_URL,
    external: true,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
];

function PortalOption({ portal }) {
  const content = (
    <>
      <span className="motta-login__icon">{portal.icon}</span>
      <span className="motta-login__text">
        <span className="motta-login__label">{portal.label}</span>
        <span className="motta-login__desc">{portal.description}</span>
      </span>
      <svg className="motta-login__chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </>
  );

  if (portal.external) {
    return (
      <a href={portal.href} className="motta-login__option">
        {content}
      </a>
    );
  }
  return (
    <Link href={portal.href} className="motta-login__option">
      {content}
    </Link>
  );
}

export default function LoginChooser() {
  return (
    <main className="motta-login">
      <section className="motta-login__card" aria-labelledby="motta-login-title">
        <Link href="/" aria-label="Motta Financial home" className="motta-login__logo">
          <img src="/assets/img/logo/logo.png" alt="Motta Financial" />
        </Link>

        <h1 id="motta-login-title" className="motta-login__title">
          Log in to Motta
        </h1>
        <p className="motta-login__sub">Choose the portal you&apos;d like to access.</p>

        <nav className="motta-login__list" aria-label="Portals">
          {PORTALS.map((portal) => (
            <PortalOption key={portal.id} portal={portal} />
          ))}
        </nav>

        <p className="motta-login__foot">
          Not sure which to choose? <Link href="/contact">Contact us</Link> and
          we&apos;ll help you get set up.
        </p>
      </section>
    </main>
  );
}

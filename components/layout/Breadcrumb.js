import Link from 'next/link';
import ReactDOM from 'react-dom';

/**
 * Breadcrumb — page header with the same look as the homepage hero:
 * a dark-green band with a sage wash, an optional eyebrow tag, the
 * page title, and breadcrumb crumbs. Pages can pass a Motta photo via
 * `backgroundImage`; there is deliberately no stock-photo fallback.
 */
export default function Breadcrumb({
  breadcrumbTitle,
  crumbLabel,
  eyebrow,
  tagline,
  backgroundImage,
  backHref = '/',
  backLabel = 'Home',
}) {
  const bg = backgroundImage;

  // The banner photo is a CSS background, so the browser's preload scanner can't
  // see it and it only starts downloading after the stylesheet has been parsed.
  // It is the largest paint on the page, so ask for it up front.
  if (bg && typeof ReactDOM.preload === 'function') {
    ReactDOM.preload(bg, { as: 'image', fetchPriority: 'high' });
  }

  return (
    <section
      className="breadcrumb__area motta-breadcrumb"
      aria-label="Page header"
    >
      {bg ? (
        <div
          className="motta-breadcrumb__photo"
          style={{ backgroundImage: `url(${bg})` }}
          aria-hidden="true"
        />
      ) : null}
      <div className="motta-breadcrumb__wash" aria-hidden="true" />
      <div className="motta-breadcrumb__rule" aria-hidden="true" />
      <div className="container">
        <div className="row">
          <div className="col-lg-9">
            <div className="breadcrumb__content motta-breadcrumb__content">
              {eyebrow ? (
                <span className="motta-breadcrumb__eyebrow">
                  <span
                    className="motta-breadcrumb__eyebrow-dot"
                    aria-hidden="true"
                  />
                  {eyebrow}
                </span>
              ) : null}
              <h1 className="title motta-breadcrumb__title">
                {breadcrumbTitle}
              </h1>
              {tagline ? (
                <p className="motta-breadcrumb__tagline">{tagline}</p>
              ) : null}
              <nav aria-label="breadcrumb">
                <div className="motta-breadcrumb__crumbs">
                  <Link href={backHref} className="motta-breadcrumb__crumb-link">{backLabel}</Link>
                  <span className="motta-breadcrumb__crumb-sep" aria-hidden="true">/</span>
                  <span className="motta-breadcrumb__crumb-current" aria-current="page">{crumbLabel || breadcrumbTitle}</span>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Layout from '@/components/layout/Layout';
import Link from 'next/link';
import TeamContactLinks from '@/components/team/TeamContactLinks';
import TeamBioSheet from '@/components/team/TeamBioSheet';

export const metadata = {
  title: 'Meet Our Team | Motta Financial',
  description:
    'Meet the Motta Financial team — the partners, advisors, and associates leading our tax, accounting, advisory, and client experience practices.',
};

const teamMembers = [
  {
    slug: 'dat-le',
    name: 'Dat Le, CPA',
    title: 'Managing Partner & Founder',
    group: 'Firm Leadership',
    credentials: 'CPA · Suffolk Adjunct Professor · Boston · Las Vegas',
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Portrait%20%28Headshot%29%20-%20Dat%20Le%20%5BWM%5D-kVzKTBVlGdBFKtNQtGCsPYvs3UAxYw.jpg',
    blurb:
      "Dat Le is the Founder and Managing Partner of Motta Financial, leading the firm's strategic direction across tax, accounting, and advisory services from offices in Boston and Las Vegas. A two-time Suffolk University graduate, Dat built his foundation as a top-rated Audit Senior at Deloitte & Touche before deepening his technical skills through senior consulting and controller roles supporting IPOs, SPAC transactions, and complex revenue recognition.",
    email: 'Dat.Le@MottaFinancial.com',
    linkedin: 'https://www.linkedin.com/in/dat-le-cpa-589b451b/',
    calendly: 'https://calendly.com/dat-le-motta',
  },
  {
    slug: 'amy-sparaco',
    name: 'Amy Sparaco',
    title: 'Manager, Accounting Advisory',
    group: 'Accounting',
    credentials: 'Technical Accounting Lead · AI Business Transformation Certified',
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Amy%20Sparaco-thMF9RPQsNKnzXdBn7bBp6qqnu74rt.jpg',
    blurb:
      "Amy leads Motta's accounting advisory practice, overseeing every client engagement from monthly bookkeeping through Fractional CFO services. She pairs world-class technical accounting with Motta certification in AI Business Transformation, delivering GAAP-compliant work product with intelligent AI integrated directly into client operations.",
    email: 'Amy.Sparaco@MottaFinancial.com',
    linkedin: 'https://www.linkedin.com/in/amysparaco/',
    calendly: 'https://calendly.com/amy-sparaco-mottafinancial',
  },
  {
    slug: 'caleb-long',
    name: 'Caleb Long',
    title: 'Director, Corporate Development & M&A',
    group: 'Business Advisory',
    credentials: 'Strategic Finance · M&A · Business Transformation',
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Caleb%20Long-gj3veS3Ddc1lHawERIs0UQHSFk3wDX.jpg',
    blurb:
      "Caleb leads Motta's corporate development and M&A practice, advising business owners and platform investors on acquisitions, capital decisions, and post-close integration. He brings 7+ years of in-house strategic finance and corporate development experience sourcing, modeling, and executing transactions across the lower-middle market through institutional-backed platforms.",
    email: 'Caleb.Long@MottaFinancial.com',
    linkedin: 'https://www.linkedin.com/in/caleb-long/',
    calendly: 'https://calendly.com/caleb-long-mottafinancial',
  },
  {
    slug: 'micaela-palacios',
    name: 'Micaela Palacios',
    title: 'Associate, Tax Advisory',
    group: 'Tax',
    credentials: 'CPA Eligible · Suffolk University · Bilingual EN / ES',
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Micaela%20Palacios-66rSwUgEL32LdNFmli6cwtTfzysmOs.jpg',
    blurb:
      "Micaela focuses on individual tax preparation, year-round planning, and equity-compensation strategy for employees navigating RSUs, ISOs, and ESPPs. A Suffolk Sawyer Honors graduate (3.95 GPA, Beta Alpha Psi), she brings real client experience from Suffolk's EEDC clinic and serves Motta's multilingual client community in English and Spanish.",
    email: 'Micaela.Palacios@MottaFinancial.com',
    linkedin: 'https://www.linkedin.com/in/micaela-palacios-v16/',
    calendly: 'https://calendly.com/micaela-palacios-mottafinancial',
  },
  {
    slug: 'julian-jacobson',
    name: 'Julian Jacobson',
    title: 'Associate, Client Operations',
    group: 'Client Operations',
    credentials: 'Client Onboarding · Proposals & Billing · Workflow Coordination',
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Julian%20Jacobson-pV0TqUNQjGRcjZeurX7MCTny9ac5Gs.jpg',
    blurb:
      "Julian is Motta's Client Operations Associate, the operational bridge between clients and the internal team. He keeps proposals, onboarding, billing, and workflow visibility moving across the firm, owning engagement letters and invoicing through Ignition, deadline and follow-up tracking in Karbon, and the day-to-day communication that keeps every engagement responsive. His background spans operations and partnership roles at WWE, the Santa Cruz Warriors, and SponsorUnited.",
    email: 'Julian.Jacobson@MottaFinancial.com',
    linkedin: 'https://www.linkedin.com/in/julianjacobson5/',
    calendly: 'https://calendly.com/julian-jacobson-mottafinancial',
  },
  {
    slug: 'shinika-shelley',
    name: 'Shinika Shelley',
    title: 'Senior Accounting Consultant',
    group: 'Accounting',
    credentials: 'Controller-Level · Fractional CFO · Multi-Client · 19 Years Experience',
    image: '/assets/img/team/shinika-shelley.jpg',
    blurb:
      "Shinika is a senior accounting professional with nineteen years of experience delivering full-cycle accounting, financial reporting, and advisory services across healthcare, SaaS, B2B, entertainment, and real estate. She has served in Controller and Fractional CFO capacities — leading month-end close, cash flow strategy, multi-entity reporting, and client advisory for businesses ranging from dental investment portfolios to entertainment industry clients. Known for her precision, process improvement instincts, and ability to manage complex multi-client engagements, Shinika is also the founder of Last Stop Consulting LLC.",
    email: 'Shinika.Shelley@MottaFinancial.com',
    linkedin: 'https://www.linkedin.com/in/shinika-shelley-367385116/',
    calendly: 'https://calendly.com/shinika-shelley-mottafinancial',
  },
];

function TeamCard({ member, eager }) {
  return (
    <article className="motta-tcard">
      <div className="motta-tcard__photo">
        <img
          src={member.image || '/placeholder.svg'}
          alt={`Headshot of ${member.name}`}
          loading={eager ? undefined : 'lazy'}
          decoding="async"
        />
      </div>
      <div className="motta-tcard__body">
        <span className="motta-tcard__group">{member.group}</span>
        <h3 className="motta-tcard__name">{member.name}</h3>
        <p className="motta-tcard__role">{member.title}</p>
        <p className="motta-tcard__cred">{member.credentials}</p>
        <p className="motta-tcard__bio">{member.blurb}</p>
        <div className="motta-tcard__more">
          <TeamBioSheet member={member} />
        </div>
      </div>
      <TeamContactLinks member={member} />
    </article>
  );
}

export default function AboutTeamPage() {
  return (
    <>
      <Layout
        headerStyle={5}
        footerStyle={1}
        breadcrumbTitle="Meet Our Team"
        breadcrumbEyebrow="The Team / Tech-forward CPAs"
      >
        <section className="team__area-two pb-90" style={{ paddingTop: '30px' }}>
          <div className="container">

            <div className="row justify-content-center">
              <div className="col-12">
                <div className="section-title text-center mb-40 tg-heading-subheading animation-style3">
                  <h2 className="title tg-element-title">The Ones Who Get It Done</h2>
                  <p className="mt-3 mx-auto" style={{ fontFamily: 'var(--tg-body-font-family)', fontSize: '16px', color: '#5A5F4E', maxWidth: '860px', lineHeight: '1.8' }}>
                    The partners, advisors, and associates leading Motta Financial&apos;s tax, accounting, advisory, and client experience practices, across our Boston and Las Vegas offices.
                  </p>
                </div>
              </div>
            </div>

            <div className="motta-tgrid">
              {teamMembers.map((member, idx) => (
                <TeamCard key={member.slug} member={member} eager={idx < 2} />
              ))}
            </div>

            <div className="row justify-content-center mt-50">
              <div className="col-lg-8 text-center">
                <p style={{ fontFamily: 'var(--tg-body-font-family)', fontSize: '15px', color: '#5A5F4E', marginBottom: '24px' }}>
                  Want to talk with our team about your tax, accounting, or advisory needs?
                </p>
                <Link href="/contact" className="btn">
                  Contact Our Team
                </Link>
              </div>
            </div>

          </div>
        </section>
      </Layout>
    </>
  );
}

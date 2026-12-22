import { ArrowUp, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CAMPAIGN, NAV_LINKS } from '@/data/content';

const officialLinks = [
  { label: 'InAmigos Foundation Website', href: CAMPAIGN.site },
  { label: 'Official Volunteer Page', href: CAMPAIGN.volunteerUrl },
  { label: 'Official Donation Page', href: CAMPAIGN.donateUrl },
];

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer className="relative bg-navy-950 pt-16 pb-8 text-blue-100/70">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(124,58,237,0.12),transparent)]" aria-hidden="true" />
        <div className="container-x relative">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-grad-brand shadow-glow">
                  <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-white">
                    <path d="M7 5v7a5 5 0 0 0 10 0V5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                    <path d="M4 3h16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                  </svg>
                </span>
                <div>
                  <p className="font-display text-xl font-extrabold text-white">Digital Udaan</p>
                  <p className="text-xs text-blue-200/70">{CAMPAIGN.tagline}</p>
                </div>
              </div>
              <p className="mt-5 max-w-md text-sm leading-relaxed">
                A proposed digital literacy awareness campaign concept developed for InAmigos
                Foundation.
              </p>
            </div>

            <nav className="lg:col-span-2" aria-label="Footer navigation">
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-sm transition-colors hover:text-white">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
                Reach Us
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href={`mailto:${CAMPAIGN.email}`}
                    className="flex items-start gap-2.5 transition-colors hover:text-white"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" />
                    <span className="break-all">{CAMPAIGN.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CAMPAIGN.phoneHref}
                    className="flex items-start gap-2.5 transition-colors hover:text-white"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" />
                    {CAMPAIGN.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" />
                  {CAMPAIGN.addressShort}
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
                Official Links
              </h3>
              <ul className="mt-4 space-y-2.5">
                {officialLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-sm transition-colors hover:text-white"
                    >
                      {link.label}
                      <ExternalLink className="h-3.5 w-3.5 text-blue-300 opacity-0 transition-opacity group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14 border-t border-white/10 pt-7">
            <p className="text-sm">
              &copy; 2026 Digital Udaan – Campaign Website Concept. Created as part of the AI
              Website Development Internship task at InAmigos Foundation.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-blue-200/60">
              This website is a campaign concept developed for an internship assignment and is not
              an independent official donation or registration portal.
            </p>
          </div>
        </div>
      </footer>

      {/* Back to top */}
      <a
        href="#home"
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-grad-brand text-white shadow-card-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-glow ${
          showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </a>
    </>
  );
}

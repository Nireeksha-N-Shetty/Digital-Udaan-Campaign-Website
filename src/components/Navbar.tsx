import { useEffect, useState } from 'react';
import { Menu, X, HeartHandshake } from 'lucide-react';
import { CAMPAIGN, NAV_LINKS } from '@/data/content';

function Logo() {
  return (
    <a href="#home" className="flex items-center gap-3" aria-label="Digital Udaan – back to top">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-grad-brand shadow-lg shadow-brand-600/30">
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-white">
          <path d="M7 5v7a5 5 0 0 0 10 0V5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M4 3h16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className="block font-display text-lg font-extrabold tracking-tight text-navy-900">
          Digital Udaan
        </span>
        <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-brand-600">
          InAmigos Foundation
        </span>
      </span>
    </a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 shadow-card backdrop-blur-lg' : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex h-20 items-center justify-between" aria-label="Main navigation">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  scrolled
                    ? active === link.href.slice(1)
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-slate-600 hover:text-brand-700'
                    : active === link.href.slice(1)
                      ? 'bg-white/15 text-white'
                      : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a href="#get-involved" className="btn-primary !px-6 !py-2.5">
            <HeartHandshake className="h-4 w-4" />
            Join Our Mission
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-xl lg:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {scrolled && !open ? (
            <Menu className="h-6 w-6 text-navy-900" />
          ) : (
            <Menu className={`h-6 w-6 ${open ? 'text-navy-900' : 'text-white'}`} />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 top-20 z-40 bg-white lg:hidden ${
          open ? 'block' : 'hidden'
        }`}
      >
        <ul className="container-x flex flex-col gap-1 py-6">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-4 py-3.5 text-base font-semibold transition-colors ${
                  active === link.href.slice(1)
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mt-4">
            <a
              href="#get-involved"
              onClick={() => setOpen(false)}
              className="btn-primary w-full"
            >
              <HeartHandshake className="h-4 w-4" />
              Join Our Mission
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

import { ArrowRight, Sparkles, HeartHandshake } from 'lucide-react';
import { CAMPAIGN, IMAGES } from '@/data/content';
import SmartImage from '@/components/SmartImage';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-navy-950 pt-20">
      {/* decorative layers */}
      <div className="absolute inset-0 bg-hero-radial" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(7,10,36,0)_0%,rgba(7,10,36,0.9)_85%)]"
        aria-hidden="true"
      />
      <div
        className="absolute -left-24 top-32 h-72 w-72 animate-float rounded-full bg-violet2-600/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -right-16 bottom-40 h-80 w-80 animate-float-slow rounded-full bg-brand-600/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative grid items-center gap-14 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <span className="section-label border border-white/20 bg-white/10 text-blue-100 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            {CAMPAIGN.label}
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Bridging the Digital Divide,{' '}
            <span className="bg-gradient-to-r from-blue-300 via-violet2-400 to-blue-300 bg-clip-text text-transparent">
              Empowering Every Generation.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-blue-100/90">
            Making digital education accessible, creating opportunities and empowering communities
            for a connected future.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#mission" className="btn-primary">
              Explore Our Mission
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={CAMPAIGN.volunteerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light"
            >
              <HeartHandshake className="h-4 w-4" />
              Become a Volunteer
            </a>
          </div>

          <p className="mt-8 text-xs leading-relaxed text-blue-200/60 max-w-md">
            Digital Udaan is a proposed campaign concept developed for an internship project — not
            an officially launched programme of InAmigos Foundation.
          </p>
        </div>

        <div className="relative">
          <div
            className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-brand-600/40 via-transparent to-violet2-600/40 blur-2xl"
            aria-hidden="true"
          />
          <div className="relative animate-float-slow">
            <SmartImage
              src={IMAGES.hero}
              alt="Students learning computer and digital skills together in a bright classroom"
              loading="eager"
              wrapperClassName="rounded-[2rem] shadow-card-lg ring-1 ring-white/20 aspect-[4/3]"
            />
            <div className="absolute -bottom-6 -left-4 rounded-2xl bg-white/95 px-5 py-4 shadow-card-lg backdrop-blur sm:left-8">
              <p className="font-display text-sm font-bold text-navy-900">Digital literacy for all</p>
              <p className="mt-0.5 text-xs text-slate-500">Children · Women · Youth · Communities</p>
            </div>
          </div>
        </div>
      </div>

      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="relative block h-14 w-full text-white"
        aria-hidden="true"
      >
        <path d="M0 80V40c240 32 480 40 720 20S1200 8 1440 32v48Z" fill="currentColor" />
      </svg>
    </section>
  );
}

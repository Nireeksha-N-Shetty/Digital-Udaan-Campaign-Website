import { Clock3, Megaphone, Building2, ArrowRight, ExternalLink } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { CAMPAIGN } from '@/data/content';

const options = [
  {
    icon: Clock3,
    title: 'Volunteer Your Time',
    description:
      'Offer a few hours to support digital learning activities in your community.',
  },
  {
    icon: Megaphone,
    title: 'Spread Awareness',
    description:
      'Talk to family, friends and neighbours about digital skills and safe internet use.',
  },
  {
    icon: Building2,
    title: 'Support the Foundation',
    description:
      'Contribute to the foundation\u2019s broader work through its official channels.',
  },
];

export default function Support() {
  return (
    <section id="support" className="bg-slate-50 py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-label bg-brand-50 text-brand-700">Support the Campaign</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-[2.6rem]">
            Every Digital Skill Shared Is a Life Given New Wings.
          </h2>
          <p className="mt-4 text-slate-600">
            Support digital awareness and inclusive learning by contributing your time, sharing
            knowledge or supporting the foundation&rsquo;s work.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {options.map((option, i) => (
            <Reveal as="li" key={option.title} delay={i * 100}>
              <article className="card-hover h-full rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-card">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-grad-brand-soft text-brand-700">
                  <option.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-navy-900">{option.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{option.description}</p>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={200}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <a href="#get-involved" className="btn-primary">
              Join Our Mission
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={CAMPAIGN.donateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-dark"
            >
              Support the Foundation
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-center text-xs leading-relaxed text-slate-500">
            The &ldquo;Support the Foundation&rdquo; button opens the foundation&rsquo;s general
            donation page. Donations made there are not specifically allocated to Digital Udaan,
            and this website does not collect any payments.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

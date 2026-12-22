import { ArrowRight, BookOpen, FileEdit, Megaphone, Users2 } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { CAMPAIGN } from '@/data/content';

const opportunities = [
  {
    icon: BookOpen,
    title: 'Teach Basic Digital Skills',
    description: 'Share everyday computer knowledge with first-time learners.',
  },
  {
    icon: FileEdit,
    title: 'Create Learning Content',
    description: 'Help build simple guides and material that make learning easier.',
  },
  {
    icon: Megaphone,
    title: 'Spread Digital Awareness',
    description: 'Carry the message of safe and confident internet use further.',
  },
  {
    icon: Users2,
    title: 'Support Community Learning',
    description: 'Encourage and assist local groups on their digital journey.',
  },
];

export default function GetInvolved() {
  return (
    <section
      id="get-involved"
      className="relative overflow-hidden bg-navy-900 py-20 lg:py-28"
    >
      <div className="absolute inset-0 bg-hero-radial opacity-80" aria-hidden="true" />
      <div
        className="absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-brand-600/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-label border border-white/20 bg-white/10 text-blue-100">
            Get Involved
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
            Share What You Know. Change Where It Leads.
          </h2>
          <p className="mt-4 text-blue-100/80">
            You don&rsquo;t need to be an expert to make a difference. Your time, knowledge and
            willingness to help can encourage others to learn and grow.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {opportunities.map((opportunity, i) => (
            <Reveal as="li" key={opportunity.title} delay={i * 100}>
              <article className="card-hover group h-full rounded-3xl border border-white/10 bg-white/[0.07] p-7 backdrop-blur hover:border-white/25">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-grad-brand text-white shadow-glow transition-transform duration-300 group-hover:scale-110">
                  <opportunity.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-white">
                  {opportunity.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-blue-100/75">
                  {opportunity.description}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={200}>
          <div className="mt-14 overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-r from-brand-700/60 via-navy-800/80 to-violet2-700/50 p-8 text-center backdrop-blur sm:p-12">
            <h3 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              Ready to lend your time and skills?
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-blue-100/85">
              Register your interest through the official InAmigos Foundation volunteer page — you
              will be leaving this website to do so.
            </p>
            <a
              href={CAMPAIGN.volunteerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-7 !px-8 !py-4 text-base"
            >
              Become a Volunteer
              <ArrowRight className="h-5 w-5" />
            </a>
            <p className="mt-4 text-xs text-blue-200/60">
              Opens the official InAmigos Foundation website in a new tab. No registration details
              are collected on this website.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

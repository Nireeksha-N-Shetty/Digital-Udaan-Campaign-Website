import { Monitor, ShieldAlert, Lightbulb, Scale, Info } from 'lucide-react';
import Reveal from '@/components/Reveal';

const goals = [
  {
    icon: Monitor,
    title: 'Promote Basic Computer Knowledge',
    description:
      'Help individuals understand computers, technology and essential digital skills.',
  },
  {
    icon: ShieldAlert,
    title: 'Encourage Safe Internet Usage',
    description:
      'Spread awareness of online safety, privacy, responsible internet use and cyber awareness.',
  },
  {
    icon: Lightbulb,
    title: 'Improve Digital Awareness',
    description:
      'Help communities understand how technology can support education, communication and everyday activities.',
  },
  {
    icon: Scale,
    title: 'Create Equal Learning Opportunities',
    description:
      'Encourage accessible digital learning opportunities for children, women and young people.',
  },
];

export default function Goals() {
  return (
    <section id="goals" className="bg-slate-50 py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-label bg-brand-50 text-brand-700">Campaign Goals</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-[2.6rem]">
            What Digital Udaan Sets Out to Achieve
          </h2>
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {goals.map((goal, i) => (
            <Reveal as="li" key={goal.title} delay={i * 100}>
              <article className="card-hover group h-full rounded-3xl border border-slate-100 bg-white p-7 shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-grad-brand-soft text-brand-700 transition-all duration-300 group-hover:bg-grad-brand group-hover:text-white">
                  <goal.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-navy-900">
                  {goal.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{goal.description}</p>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={200}>
          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-blue-200/70 bg-blue-50/70 px-5 py-4">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-slate-600">
              Digital Udaan is a proposed campaign concept. The goals and expected impact described
              here represent intended outcomes, not confirmed programme achievements.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

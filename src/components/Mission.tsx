import { Baby, Heart, Rocket, ShieldCheck } from 'lucide-react';
import Reveal from '@/components/Reveal';

const missions = [
  {
    number: '01',
    icon: Baby,
    title: 'Digital Education for Children',
    description:
      'Encourage children to develop basic computer knowledge and digital learning skills through accessible educational opportunities.',
  },
  {
    number: '02',
    icon: Heart,
    title: "Women's Digital Empowerment",
    description:
      'Promote digital literacy among women and support their ability to use technology for learning, communication and independence.',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Youth Skill Development',
    description:
      'Encourage young people to develop practical computer skills, digital knowledge and technology awareness.',
  },
  {
    number: '04',
    icon: ShieldCheck,
    title: 'Digital Awareness and Safety',
    description:
      'Promote responsible internet usage, online safety, privacy awareness and confidence in using digital platforms.',
  },
];

export default function Mission() {
  return (
    <section id="mission" className="relative overflow-hidden bg-navy-900 py-20 lg:py-28">
      <div className="absolute inset-0 bg-hero-radial opacity-70" aria-hidden="true" />
      <div
        className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-violet2-600/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-label border border-white/20 bg-white/10 text-blue-100">
            Our Mission
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
            Four Paths to a Digitally Inclusive India
          </h2>
          <p className="mt-4 text-blue-100/80">
            Proposed focus areas that guide the direction of the Digital Udaan campaign concept.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {missions.map((mission, i) => (
            <Reveal as="li" key={mission.number} delay={i * 100}>
              <article className="card-hover group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.07] p-7 backdrop-blur hover:border-white/25 hover:bg-white/[0.11]">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-grad-brand text-white shadow-glow transition-transform duration-300 group-hover:scale-110">
                    <mission.icon className="h-6 w-6" />
                  </span>
                  <span className="font-display text-3xl font-extrabold text-white/15 transition-colors group-hover:text-white/25">
                    {mission.number}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-lg font-bold text-white">{mission.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-blue-100/75">{mission.description}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

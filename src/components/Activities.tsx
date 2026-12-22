import { MousePointerClick, Globe2, Presentation, Users } from 'lucide-react';
import Reveal from '@/components/Reveal';
import SmartImage from '@/components/SmartImage';
import { IMAGES } from '@/data/content';

const activities = [
  {
    icon: MousePointerClick,
    image: IMAGES.activities.computer,
    alt: 'Children working together on computers in a school setting',
    title: 'Basic Computer Learning',
    points: ['Computer fundamentals.', 'Keyboard and mouse skills.', 'Basic digital applications.'],
  },
  {
    icon: Globe2,
    image: IMAGES.activities.internet,
    alt: 'A young student learning online safely with a headset',
    title: 'Internet Awareness',
    points: ['Safe browsing.', 'Identifying online risks.', 'Digital privacy awareness.'],
  },
  {
    icon: Presentation,
    image: IMAGES.activities.workshops,
    alt: 'Young women collaborating on laptops during a learning session',
    title: 'Digital Learning Workshops',
    points: ['Technology awareness sessions.', 'Learning resources.', 'Practical digital education.'],
  },
  {
    icon: Users,
    image: IMAGES.activities.community,
    alt: 'Volunteers leading an educational session for a community group',
    title: 'Community Participation',
    points: [
      'Volunteer-led awareness activities.',
      'Knowledge-sharing sessions.',
      'Encouraging digital inclusion.',
    ],
  },
];

export default function Activities() {
  return (
    <section id="activities" className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-label bg-brand-50 text-brand-700">Activities &amp; Initiatives</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-[2.6rem]">
            Small Steps. Meaningful Digital Change.
          </h2>
          <p className="mt-4 text-slate-600">
            Suggested campaign activities that could bring digital awareness to everyday
            communities.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {activities.map((activity, i) => (
            <Reveal as="li" key={activity.title} delay={i * 100}>
              <article className="card-hover group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card sm:flex-row">
                <SmartImage
                  src={activity.image}
                  alt={activity.alt}
                  wrapperClassName="h-52 w-full shrink-0 sm:h-auto sm:w-44 lg:w-52"
                />
                <div className="flex flex-col p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-grad-brand-soft text-brand-700 transition-all duration-300 group-hover:bg-grad-brand group-hover:text-white">
                      <activity.icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-navy-900">{activity.title}</h3>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {activity.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <span
                          className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

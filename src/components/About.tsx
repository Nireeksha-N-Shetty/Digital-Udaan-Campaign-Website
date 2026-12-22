import { Target } from 'lucide-react';
import Reveal from '@/components/Reveal';
import SmartImage from '@/components/SmartImage';
import { IMAGES } from '@/data/content';

const paragraphs = [
  'Digital Udaan is a proposed social awareness campaign focused on making digital education more accessible to underserved communities.',
  'The campaign aims to promote digital literacy, computer education, internet awareness and technology access among children, women and young people.',
  'In an increasingly digital world, knowing how to use computers, access online information and navigate digital services has become an important skill. However, not everyone has equal access to digital resources and learning opportunities.',
  'Digital Udaan aims to encourage awareness, learning and community participation to help bridge this digital divide.',
];

export default function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <Reveal>
          <span className="section-label bg-brand-50 text-brand-700">About the Campaign</span>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-[2.6rem]">
            What is Digital Udaan?
          </h2>
        </Reveal>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div
                className="absolute -inset-3 rounded-[2.2rem] bg-grad-brand-soft rotate-2"
                aria-hidden="true"
              />
              <SmartImage
                src={IMAGES.about}
                alt="A teacher guiding children through a computer lesson in a modern classroom"
                wrapperClassName="relative rounded-[2rem] shadow-card-lg aspect-[4/3]"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="space-y-5 text-base leading-relaxed text-slate-600">
              {paragraphs.map((text, i) => (
                <p key={i} className={i === 0 ? 'text-lg font-medium text-navy-900' : ''}>
                  {text}
                </p>
              ))}
            </div>

            <div className="card-hover mt-8 rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-7 shadow-card">
              <div className="flex items-start gap-4">
                <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-grad-brand text-white shadow-lg shadow-brand-600/30">
                  <Target className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-navy-900">Campaign Objective</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    To inspire inclusive digital learning and encourage individuals to develop
                    essential digital skills, improve technology awareness and participate
                    confidently in the digital world.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

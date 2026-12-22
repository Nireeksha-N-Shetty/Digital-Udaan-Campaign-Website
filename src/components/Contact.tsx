import { FormEvent, useState } from 'react';
import {
  Building2,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import Reveal from '@/components/Reveal';
import { CAMPAIGN } from '@/data/content';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const initialForm: FormState = { name: '', email: '', subject: '', message: '' };

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = 'Please enter your full name.';
  else if (form.name.trim().length < 2) errors.name = 'Name must be at least 2 characters.';
  if (!form.email.trim()) errors.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
    errors.email = 'Please enter a valid email address.';
  if (!form.subject.trim()) errors.subject = 'Please enter a subject.';
  if (!form.message.trim()) errors.message = 'Please enter a message.';
  else if (form.message.trim().length < 10)
    errors.message = 'Message should be at least 10 characters.';
  return errors;
}

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: CAMPAIGN.email,
    href: `mailto:${CAMPAIGN.email}`,
    external: false,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: CAMPAIGN.phone,
    href: CAMPAIGN.phoneHref,
    external: false,
  },
  {
    icon: Globe,
    label: 'Official Website',
    value: 'inamigosfoundation.org.in',
    href: CAMPAIGN.site,
    external: true,
  },
];

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});

  const update = (field: keyof FormState) => (e: { target: { value: string } }) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const body = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      '',
      form.message.trim(),
    ].join('\n');
    const mailto = `mailto:${CAMPAIGN.email}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
        : 'border-slate-200 focus:border-brand-500 focus:ring-brand-200'
    }`;

  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-label bg-brand-50 text-brand-700">Contact</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-[2.6rem]">
            Let&rsquo;s Build a Connected Future Together.
          </h2>
          <p className="mt-4 text-slate-600">
            Questions about the campaign, volunteering opportunities or the foundation? Get in
            touch through the official contact details below.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-5">
          {/* Official details */}
          <Reveal className="lg:col-span-2">
            <div className="h-full rounded-3xl bg-navy-900 p-8 text-white shadow-card-lg">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-grad-brand shadow-glow">
                  <Building2 className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-blue-200/70">Organization</p>
                  <p className="font-display text-lg font-bold">InAmigos Foundation</p>
                </div>
              </div>

              <ul className="mt-8 space-y-6">
                {contactMethods.map((method) => (
                  <li key={method.label}>
                    <a
                      href={method.href}
                      {...(method.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="group flex items-start gap-4 rounded-xl p-2 -m-2 transition-colors hover:bg-white/5"
                    >
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-blue-200 transition-colors group-hover:bg-white/20 group-hover:text-white">
                        <method.icon className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-xs uppercase tracking-[0.16em] text-blue-200/70">
                          {method.label}
                        </span>
                        <span className="mt-0.5 block break-all text-sm font-medium text-white group-hover:text-blue-100">
                          {method.value}
                          {method.external && (
                            <ExternalLink className="ml-1.5 inline h-3.5 w-3.5 text-blue-300" />
                          )}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}

                <li className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-blue-200">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-[0.16em] text-blue-200/70">
                      Address
                    </span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-white">
                      {CAMPAIGN.address}
                    </span>
                  </span>
                </li>
              </ul>
            </div>
          </Reveal>

          {/* Contact form */}
          <Reveal delay={120} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="h-full rounded-3xl border border-slate-100 bg-white p-8 shadow-card"
              aria-label="Contact form"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-navy-900">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={update('name')}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your full name"
                    className={inputClass(!!errors.name)}
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-navy-900">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={update('email')}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className={inputClass(!!errors.email)}
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-semibold text-navy-900">
                  Subject <span className="text-red-500">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={update('subject')}
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="What is your message about?"
                  className={inputClass(!!errors.subject)}
                />
                {errors.subject && (
                  <p id="contact-subject-error" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-navy-900">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={update('message')}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Write your message here..."
                  className={`${inputClass(!!errors.message)} resize-y`}
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.message}
                  </p>
                )}
              </div>

              <button type="submit" className="btn-primary mt-7 w-full sm:w-auto">
                <Send className="h-4 w-4" />
                Send Message
              </button>

              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                This form opens your email application with your message pre-filled to{' '}
                {CAMPAIGN.email}. It does not submit information directly to the foundation, and no
                data is stored on this website.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

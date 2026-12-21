import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from 'react-icons/fa';
import type { ContactInfo } from '@/lib/types';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function Contact({ contact }: { contact: ContactInfo }) {
  const methods = [
    { name: 'Email', icon: FaEnvelope, href: `mailto:${contact.email}`, display: contact.email, external: false },
    contact.phone && { name: 'Phone', icon: FaPhone, href: `tel:${contact.phone}`, display: contact.phone, external: false },
    contact.linkedin && { name: 'LinkedIn', icon: FaLinkedin, href: contact.linkedin, display: 'Connect on LinkedIn', external: true },
    contact.github && { name: 'GitHub', icon: FaGithub, href: contact.github, display: 'View on GitHub', external: true },
  ].filter(Boolean) as { name: string; icon: typeof FaEnvelope; href: string; display: string; external: boolean }[];

  return (
    <section id="contact" className="scroll-mt-20 border-t border-ink-divider">
      <div className="container-page py-16 md:py-24">
        <SectionHeader eyebrow="Contact" title="Let's build something" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="mb-8 max-w-[600px] text-lg leading-[1.7] text-fg-body">{contact.pitch}</p>

            {contact.services.length > 0 && (
              <div className="card px-6 py-[22px]">
                <p className="label-caps mb-4">What I can help with</p>
                <ul className="space-y-2.5">
                  {contact.services.map((service) => (
                    <li key={service} className="flex gap-3 text-[15px] leading-relaxed text-fg-body">
                      <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-accent" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a href={`mailto:${contact.email}`} className="btn-primary">Send an email</a>
              {contact.linkedin && (
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  Message on LinkedIn
                </a>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-3 lg:col-span-5">
            {methods.map(({ name, icon: Icon, href, display, external }) => (
              <a
                key={name}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="card group flex items-center gap-4 px-5 py-4 transition-colors duration-200 hover:border-accent/40"
              >
                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-[10px] border border-ink-line bg-ink text-accent">
                  <Icon aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="label-caps block">{name}</span>
                  <span className="block truncate text-[15px] font-medium text-fg-soft transition-colors group-hover:text-fg">{display}</span>
                </span>
                <span aria-hidden="true" className="ml-auto text-accent opacity-0 transition-opacity group-hover:opacity-100">→</span>
              </a>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

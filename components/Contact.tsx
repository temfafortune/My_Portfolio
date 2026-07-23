'use client';

import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiInstagram, FiMapPin } from 'react-icons/fi';
import SectionHeading from './SectionHeading';

const contacts = [
  {
    label: 'Email',
    value: 'temfafortune@gmail.com',
    href: 'mailto:temfafortune@gmail.com',
    icon: FiMail,
  },
  {
    label: 'GitHub',
    value: 'temfafortune4',
    href: 'https://github.com/temfafortune4',
    icon: FiGithub,
  },
  {
    label: 'LinkedIn',
    value: 'Temfa N. Fortunee',
    href: 'https://www.linkedin.com/in/Temfa%20N.%20Fortunee',
    icon: FiLinkedin,
  },
  {
    label: 'Instagram',
    value: 'Fortunelia4',
    href: 'https://www.instagram.com/Fortunelia4',
    icon: FiInstagram,
  },
  {
    label: 'Location',
    value: 'Molyko, Buea (Cameroon)',
    icon: FiMapPin,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build reliable embedded systems"
          description="Open to embedded systems roles, collaborative projects, and research conversations."
        />

        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="glass-card p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {contacts.map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  <item.icon />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-muted">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="mt-2 block text-sm font-semibold text-ink hover:text-accent"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-2 text-sm font-semibold text-ink">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

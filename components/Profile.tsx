'use client';

import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

const strengths = [
  {
    title: 'Analytical Problem Solving',
    description:
      'Able to analyze and resolve complex technical problems efficiently and creatively using software and hardware engineering skills.',
  },
  {
    title: 'Communication & Collaboration',
    description:
      'Communicates effectively with team members, clients, and stakeholders to achieve shared project goals.',
  },
  {
    title: 'Systems Mindset',
    description:
      'Combines low-level programming with a system-wide view to deliver reliable embedded solutions.',
  },
];

export default function Profile() {
  return (
    <section id="profile" className="py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Profile"
          title="A disciplined, hands-on embedded engineer"
          description="Blending hardware insight, low-level programming, and software craft to ship resilient embedded systems."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {strengths.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="glass-card p-6"
            >
              <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-3 text-sm text-muted">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

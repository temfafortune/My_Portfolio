'use client';

import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

const experience = [
  {
    role: 'Engineering Lecturing Staff',
    company: 'Model Initiative of Africa',
    location: 'Buea, Cameroon',
    period: 'Since Jul 2024',
    details: [
      'Support engineering learners through structured teaching and mentoring.',
      'Contribute to lecture planning and evaluation processes.',
    ],
  },
  {
    role: 'Intern',
    company: 'Monetary Issuance Service',
    location: 'Limbe, SW Cameroon',
    period: 'Aug 2025 - Sep 2025',
    details: [
      'Managed dispatching of documents for signature and review by leadership and HR.',
      'Collaborated with IT specialists on operational flow control.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Building engineering confidence through real-world roles"
          description="Teaching, coordination, and operational support experience anchored in precision and accountability."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {experience.map((item, index) => (
            <motion.article
              key={item.role}
              initial={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="glass-card p-6"
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-muted">
                <span>{item.period}</span>
                <span>{item.location}</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-ink">{item.role}</h3>
              <p className="text-sm text-muted">{item.company}</p>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {item.details.map((detail) => (
                  <li key={detail}>• {detail}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

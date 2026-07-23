'use client';

import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

const education = {
  school: 'Government High School Limbe',
  location: 'Limbe, SW Cameroon',
  period: 'Completed Jul 2023',
  credential: 'Advanced Level',
  focus: 'Science & engineering-focused curriculum',
};

export default function Education() {
  return (
    <section id="education" className="py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation for embedded engineering"
          description="A strong secondary education background grounded in science and technology."
        />

        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="soft-card p-6"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-xl font-semibold text-ink">{education.school}</h3>
              <p className="text-sm text-muted">{education.location}</p>
            </div>
            <span className="text-xs uppercase tracking-[0.3em] text-muted">{education.period}</span>
          </div>
          <p className="mt-4 text-sm text-muted">{education.credential}</p>
          <p className="text-sm text-muted">{education.focus}</p>
        </motion.div>
      </div>
    </section>
  );
}

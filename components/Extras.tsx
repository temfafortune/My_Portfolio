'use client';

import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

const languages = [
  { label: 'English', level: 'Fluent' },
  { label: 'French', level: 'Advanced level' },
];

const interests = ['Basketball', 'Reading fiction'];

export default function Extras() {
  return (
    <section id="extras" className="py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Beyond Work"
          title="Languages, interests, and background"
          description="A balanced profile with communication strengths and creative recharge." 
        />

        <div className="grid gap-6 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-semibold text-ink">Languages</h3>
            <div className="mt-4 space-y-3 text-sm text-muted">
              {languages.map((lang) => (
                <div key={lang.label}>
                  <p className="font-semibold text-ink">{lang.label}</p>
                  <p>{lang.level}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-semibold text-ink">Interests</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {interests.map((interest) => (
                <span key={interest} className="chip">
                  {interest}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="soft-card p-6"
          >
            <h3 className="text-lg font-semibold text-ink">Personal</h3>
            <div className="mt-4 space-y-2 text-sm text-muted">
              <p>Nationality: Cameroonian</p>
              <p>Date of birth: April 18, 2005</p>
              <p>Remote work: Available</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiMapPin, FiMail, FiMonitor } from 'react-icons/fi';

const highlights = [
  'Embedded systems design',
  'Hardware & low-level programming',
  'C/C++ & Python development',
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div>
          <motion.p
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-eyebrow text-accent"
          >
            Embedded Systems Engineer
          </motion.p>
          <motion.h1
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-5 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl"
          >
            Fortunee <span className="text-glow text-accent-strong">Temfa</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-5 text-base text-muted"
          >
            Embedded systems engineer combining hardware insight with software craftsmanship. Driven by hands-on projects and a strong appetite for technical problem solving, I deliver reliable embedded solutions through pragmatic low-level programming and systems thinking.
          </motion.p>

          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 flex flex-wrap gap-3"
          >
            {highlights.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(176,136,255,0.4)] transition hover:-translate-y-1"
            >
              Connect
              <FiArrowUpRight />
            </a>
            <a
              href="/docs/CV_2026-01-07_Temfa N._Fortunee-1.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-semibold text-muted transition hover:border-accent hover:text-ink"
            >
              Download CV
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8 flex flex-wrap gap-3 text-sm text-muted"
          >
            <span className="chip">
              <FiMapPin /> Molyko, Buea (Cameroon)
            </span>
            <span className="chip">
              <FiMonitor /> Remote work only
            </span>
            <span className="chip">
              <FiMail /> temfafortune@gmail.com
            </span>
          </motion.div>

        </div>

        <div className="relative">
          <div className="absolute -left-6 -top-6 h-full w-full rounded-[36px] bg-[linear-gradient(130deg,rgba(181,146,255,0.25),transparent_60%)] blur-2xl" />
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-[32px] border border-line bg-card shadow-[0_24px_60px_rgba(34,26,48,0.2)]"
          >
            <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(177,140,255,0.16),transparent_55%)]" />
            <Image
              src="/images/profile_2.jpeg"
              alt="Fortunee Temfa portrait"
              width={720}
              height={960}
              className="h-full w-full object-cover"
              priority
            />
          </motion.div>

          <div className="mt-6 w-full max-w-sm rounded-2xl border border-line bg-card p-4 text-sm text-muted shadow-[0_20px_50px_rgba(32,24,46,0.2)] backdrop-blur float-rise sm:max-w-xs lg:absolute lg:-left-48 lg:top-8 lg:mt-0">
            <p className="text-xs uppercase tracking-[0.3em] text-muted">Focus</p>
            <p className="mt-3 text-base font-semibold text-ink">Reliable embedded systems through disciplined engineering.</p>
          </div>

        </div>
      </div>
    </section>
  );
}

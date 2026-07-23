'use client';

import SectionHeading from './SectionHeading';

const technicalSkills = [
  'Embedded systems design',
  'Hardware design',
  'Low-level programming',
  'Embedded software development',
  'C/C++ programming',
  'Debugging & code optimization',
  'Software engineering principles',
  'System-level thinking',
  'Python programming',
];

const tools = ['Git', 'Development tooling', 'Version control workflows'];

export default function Skills() {
  return (
    <section id="skills" className="py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="Technical focus across hardware and software"
          description="Embedded engineering expertise built through hands-on learning and low-level development." 
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="soft-card p-6">
            <h3 className="text-lg font-semibold text-ink">Technical Skills</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {technicalSkills.map((skill) => (
                <span key={skill} className="chip">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="soft-card p-6">
            <h3 className="text-lg font-semibold text-ink">Tools & Practices</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {tools.map((tool) => (
                <span key={tool} className="chip">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

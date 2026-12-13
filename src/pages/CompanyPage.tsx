import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';

type Person = { name: string; role: string; email?: string; highlight?: boolean };

/**
 * The team shown here must match leadership.bansify.com exactly. Google reads both
 * pages as one Organization, so a second, older version of the same people is a
 * contradiction it cannot resolve.
 */
const TEAM: Person[] = [
  { name: 'Pawan Kumar Meena', role: 'Founder & CTO', email: 'founder@bansify.com' },
  { name: 'Krishna Namdev', role: 'CEO & Founding Engineer', email: 'ceo@bansify.com', highlight: true },
  { name: 'Vishnu Meena', role: 'Co-founder & COO', email: 'ops@bansify.com' },
  { name: 'Jaswant Dehariya', role: 'Founding Engineer & CMO' },
  { name: 'Yuvkesh Meena', role: 'Founding Engineer', email: 'engineering@bansify.com' },
  { name: 'Gaurav', role: 'Founding Engineer', email: 'gaurav@bansify.com' },
];

export const CompanyPage: React.FC<{ onNavigate: (p: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <Breadcrumbs items={[{ name: 'Company', path: '/company' }]} onNavigate={onNavigate} />
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Bansify</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed max-w-2xl">
        Sovereign software from Jaipur, Rajasthan. Founder <b>Pawan Kumar Meena</b>, CEO{' '}
        <b>Krishna Namdev</b>. We build browsers, mail, drive, AI and an app store for Bharat, all on
        one Bansify Account. Open source on GitHub.
      </p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {TEAM.map((p) => {
          const initials = p.name
            .split(' ')
            .map((n) => n[0])
            .join('');
          const body = (
            <>
              <div
                className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center text-sm font-bold ${
                  p.highlight ? 'bg-white text-[#0494f4]' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                }`}
              >
                {initials}
              </div>
              <div className={`text-sm font-semibold mt-2 ${p.highlight ? 'text-white' : 'text-zinc-900 dark:text-white'}`}>
                {p.name}
              </div>
              <div className={`text-xs ${p.highlight ? 'text-white/80' : 'text-zinc-500'}`}>{p.role}</div>
              {p.email ? (
                <div className={`text-xs mt-1 font-mono ${p.highlight ? 'text-white/90' : 'text-[#0494f4]'}`}>
                  {p.email}
                </div>
              ) : null}
            </>
          );
          const cls = `p-4 rounded-2xl border text-center ${
            p.highlight ? 'bg-[#0494f4] text-white border-[#0494f4]' : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800'
          }`;
          return p.email ? (
            <a key={p.name} href={`mailto:${p.email}`} className={cls}>
              {body}
            </a>
          ) : (
            <div key={p.name} className={cls}>
              {body}
            </div>
          );
        })}
      </div>

      <div className="mt-8 text-xs text-zinc-500 dark:text-zinc-500 text-center">
        12 specialists • founded 2023 • Aatmanirbhar Bharat •{' '}
        <a href="https://github.com/Bansify" target="_blank" rel="noreferrer" className="text-[#0494f4] hover:underline">
          GitHub
        </a>
      </div>

      <section className="mt-10 max-w-2xl mx-auto">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">What we build</h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Bansify builds consumer cloud software from Jaipur: an identity that every app shares, a
          webmail for your own domain, cloud storage, video meetings, an AI workspace, a browser for
          Android phones and TVs, and an Android app store where every build is SHA-256 checked.
        </p>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          The point is not to add one more app. It is to give Indian users a complete set of everyday
          tools that answer to Indian law and Indian users, and to publish the source so anyone can
          check the claim or run the stack themselves.
        </p>

        <h2 className="mt-6 text-lg font-bold text-zinc-900 dark:text-white">How we work</h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Every product is built in the open on GitHub, ships from the same account system, and is
          reviewed before release. Android builds are signed release APKs, not repackaged binaries, and
          each one is published on its project's release page.
        </p>

        <h2 className="mt-6 text-lg font-bold text-zinc-900 dark:text-white">Who runs it</h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Each person above has a public page describing exactly what they own and what they do not, at{' '}
          <a href="https://leadership.bansify.com" className="text-[#0494f4] hover:underline">
            leadership.bansify.com
          </a>
          .
        </p>
      </section>
    </div>
  );
};

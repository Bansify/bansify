import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';

type Person = { name: string; role: string; email?: string; highlight?: boolean };

const SCALLOP_TONES = ['tone-blue', 'tone-purple', 'tone-mint', 'tone-peach', 'tone-cyan', 'tone-rose'];

/**
 * The team shown here must match leadership.bansify.com exactly.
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
    <div className="py-4 sm:py-6">
      <Breadcrumbs items={[{ name: 'Company', path: '/company' }]} onNavigate={onNavigate} />

      <div className="bs-corner-scallop rounded-[24px] bg-[var(--bs-subcard)] p-5 sm:p-6">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.02em] text-[var(--bs-ink)]">
            Bansify
          </h1>
          <p className="text-[14px] text-[var(--bs-muted)] mt-2 leading-relaxed">
            Sovereign software from Jaipur, Rajasthan. Founder{' '}
            <strong className="font-semibold text-[var(--bs-ink)]">Pawan Kumar Meena</strong>, CEO{' '}
            <strong className="font-semibold text-[var(--bs-ink)]">Krishna Namdev</strong>. We build browsers,
            mail, drive, AI and an app store for Bharat, all on one Bansify Account. Open source on GitHub.
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {TEAM.map((p, idx) => {
          const initials = p.name
            .split(' ')
            .map((n) => n[0])
            .join('');
          const tone = SCALLOP_TONES[idx % SCALLOP_TONES.length];

          const body = (
            <>
              {p.highlight ? (
                <div className="bs-scallop-mask w-12 h-12 mx-auto bg-white text-[#4b46c8] flex items-center justify-center text-[15px] font-semibold">
                  {initials}
                </div>
              ) : (
                <div className={`bs-scallop-badge ${tone} w-12 h-12 mx-auto text-[15px] font-semibold`}>
                  {initials}
                </div>
              )}
              <div className={`text-[15.5px] font-medium mt-3 ${p.highlight ? 'text-white' : 'text-[var(--bs-ink)]'}`}>
                {p.name}
              </div>
              <div className={`text-[12.5px] mt-0.5 ${p.highlight ? 'text-white/85' : 'text-[var(--bs-muted)]'}`}>
                {p.role}
              </div>
              {p.email ? (
                <div className={`text-[12.5px] mt-1.5 font-medium truncate ${p.highlight ? 'text-white/95' : 'text-[var(--bs-brand-ink)]'}`}>
                  {p.email}
                </div>
              ) : null}
            </>
          );

          const cls = `rounded-[24px] p-5 text-center transition-colors block ${
            p.highlight
              ? 'bg-[var(--bs-brand)] hover:bg-[var(--bs-brand-hover)] text-white'
              : 'bg-[var(--bs-subcard)] hover:bg-[var(--bs-subcard-high)]'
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

      <div className="mt-6 text-[12.5px] text-[var(--bs-muted)] text-center flex items-center justify-center gap-2 flex-wrap">
        <span className="tabular-nums">12 specialists</span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">Founded 2023</span>
        <span aria-hidden="true">·</span>
        <span>Aatmanirbhar Bharat</span>
        <span aria-hidden="true">·</span>
        <a href="https://github.com/Bansify" target="_blank" rel="noreferrer" className="text-[var(--bs-brand-ink)] hover:underline font-medium">
          GitHub
        </a>
      </div>

      <section className="mt-8 bs-group-list">
        <div className="bs-group-row px-5 sm:px-6 py-5">
          <h2 className="text-[17px] font-medium text-[var(--bs-ink)]">What we build</h2>
          <p className="mt-2 text-[14px] text-[var(--bs-muted)] leading-relaxed">
            Bansify builds consumer cloud software from Jaipur: an identity that every app shares, a
            webmail for your own domain, cloud storage, video meetings, an AI workspace, a browser for
            Android phones and TVs, and an Android app store where every build is SHA-256 checked.
          </p>
          <p className="mt-2 text-[14px] text-[var(--bs-muted)] leading-relaxed">
            The point is not to add one more app. It is to give Indian users a complete set of everyday
            tools that answer to Indian law and Indian users, and to publish the source so anyone can
            check the claim or run the stack themselves.
          </p>
        </div>

        <div className="bs-group-row px-5 sm:px-6 py-5">
          <h2 className="text-[17px] font-medium text-[var(--bs-ink)]">How we work</h2>
          <p className="mt-2 text-[14px] text-[var(--bs-muted)] leading-relaxed">
            Every product is built in the open on GitHub, ships from the same account system, and is
            reviewed before release. Android builds are signed release APKs, not repackaged binaries, and
            each one is published on its project&apos;s release page.
          </p>
        </div>

        <div className="bs-group-row px-5 sm:px-6 py-5">
          <h2 className="text-[17px] font-medium text-[var(--bs-ink)]">Who runs it</h2>
          <p className="mt-2 text-[14px] text-[var(--bs-muted)] leading-relaxed">
            Each person above has a public page describing exactly what they own and what they do not, at{' '}
            <a href="https://leadership.bansify.com" className="text-[var(--bs-brand-ink)] hover:underline font-medium">
              leadership.bansify.com
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
};

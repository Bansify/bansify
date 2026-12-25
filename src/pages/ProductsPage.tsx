import React, { useState } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PUBLIC_APPS, appHref } from '../data/apps';
import type { AppEntry } from '../data/apps';

const SCALLOP_TONES = ['tone-blue', 'tone-purple', 'tone-mint', 'tone-peach', 'tone-cyan', 'tone-rose'];

function toneForApp(id: string): string {
  let sum = 0;
  for (let i = 0; i < id.length; i += 1) sum += id.charCodeAt(i);
  return SCALLOP_TONES[sum % SCALLOP_TONES.length];
}

const Logo: React.FC<{ app: AppEntry }> = ({ app }) => {
  const [failed, setFailed] = useState(false);
  const Icon = app.icon;
  const tone = toneForApp(app.id);
  if (app.logoSrc && !failed) {
    return (
      <span className="bs-scallop-mask w-11 h-11 bg-[var(--bs-subcard-high)] overflow-hidden flex items-center justify-center shrink-0">
        <img
          src={app.logoSrc}
          alt=""
          width={44}
          height={44}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
      </span>
    );
  }
  return (
    <div className={`bs-scallop-badge ${tone} w-11 h-11`}>
      <Icon className="w-5 h-5" strokeWidth={1.85} />
    </div>
  );
};

/**
 * Products is the same catalogue as the home page — one source of truth in `data/apps.ts`.
 */
export const ProductsPage: React.FC = () => {
  const web = PUBLIC_APPS.filter((a) => a.platform === 'web');
  const android = PUBLIC_APPS.filter((a) => a.platform === 'android');

  const render = (apps: AppEntry[]) => (
    <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
      {apps.map((app) => {
        const href = appHref(app);
        const isAndroid = app.platform === 'android';
        return (
          <a
            key={`${app.platform}-${app.id}`}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-[24px] bg-[var(--bs-subcard)] hover:bg-[var(--bs-subcard-high)] p-4 sm:p-[18px] flex flex-col justify-between transition-colors"
          >
            <div className="flex items-start gap-3.5">
              <Logo app={app} />
              <div className="min-w-0 flex-1">
                <h3 className="text-[15.5px] font-medium text-[var(--bs-ink)] truncate">{app.name}</h3>
                <p className="mt-1 text-[13px] text-[var(--bs-muted)] leading-relaxed line-clamp-2">{app.summary}</p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--bs-subborder)] flex items-center gap-1.5 text-[13px] font-semibold text-[var(--bs-brand-ink)]">
              {isAndroid ? <Download className="w-3.5 h-3.5" strokeWidth={2} /> : <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />}
              {isAndroid ? 'Download APK' : 'Open'}
            </div>
          </a>
        );
      })}
    </div>
  );

  return (
    <div className="py-4 sm:py-6">
      <Breadcrumbs items={[{ name: 'Products', path: '/products' }]} />

      <div className="bs-corner-scallop rounded-[24px] bg-[var(--bs-subcard)] p-5 sm:p-6">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.02em] text-[var(--bs-ink)]">
            Products
          </h1>
          <p className="mt-1 text-[14.5px] text-[var(--bs-muted)]">
            Every Bansify app, web and Android, on one account.
          </p>
          <p className="mt-3 text-[13.5px] text-[var(--bs-muted)] leading-relaxed">
            Bansify ships two kinds of product: web apps that open at their own bansify.com subdomain,
            and Android apps distributed as signed APK releases from each project on GitHub. Both use
            the same Bansify Account, so a sign-in on one carries to the rest.
          </p>
        </div>
      </div>

      <section className="mt-7">
        <h2 className="px-1 text-[16px] font-medium text-[var(--bs-ink)] flex items-center gap-2">
          <span>Web</span>
          <span className="text-[13px] text-[var(--bs-muted)] tabular-nums">{web.length}</span>
        </h2>
        {render(web)}
      </section>

      <section className="mt-8">
        <h2 className="px-1 text-[16px] font-medium text-[var(--bs-ink)] flex items-center gap-2">
          <span>Android</span>
          <span className="text-[13px] text-[var(--bs-muted)] tabular-nums">{android.length}</span>
        </h2>
        {render(android)}
      </section>

      <section className="mt-8 rounded-[24px] bg-[var(--bs-subcard)] p-5 sm:p-6">
        <h2 className="text-[18px] font-medium text-[var(--bs-ink)]">How the apps fit together</h2>
        <p className="text-[14px] text-[var(--bs-muted)] mt-2 leading-relaxed">
          Bansify Accounts is the identity hub. Every other product asks Accounts for a token using
          OAuth 2.0 with PKCE, so an app receives a scoped token and never sees your password. Mail,
          Drive, Pay, AI, Meet, Notes, GitPlus and the Browser all accept that one token, which is why
          a single sign-in covers the whole ecosystem.
        </p>
        <p className="text-[14px] text-[var(--bs-muted)] mt-2.5 leading-relaxed">
          The web apps are static front ends on Cloudflare Pages, and each one talks to its own
          Cloudflare Worker API. Android builds are signed release APKs built from the same source
          that is public on GitHub.
        </p>
      </section>

      <section className="mt-5">
        <h2 className="px-1 mb-3 text-[16px] font-medium text-[var(--bs-ink)]">Common questions</h2>
        <dl className="bs-group-list">
          <div className="bs-group-row px-5 py-4">
            <dt className="text-[15px] font-medium text-[var(--bs-ink)]">Do I need a separate account for each app?</dt>
            <dd className="text-[13.5px] text-[var(--bs-muted)] mt-1 leading-relaxed">
              No. One Bansify Account works across every product; signing in once on accounts.bansify.com
              covers Mail, Drive, Pay, AI, Meet, Notes and the rest.
            </dd>
          </div>
          <div className="bs-group-row px-5 py-4">
            <dt className="text-[15px] font-medium text-[var(--bs-ink)]">Where do the Android builds come from?</dt>
            <dd className="text-[13.5px] text-[var(--bs-muted)] mt-1 leading-relaxed">
              Each Android app publishes signed release APKs on its own GitHub release page, and the
              Download button above points straight at that project.
            </dd>
          </div>
          <div className="bs-group-row px-5 py-4">
            <dt className="text-[15px] font-medium text-[var(--bs-ink)]">Is Bansify open source?</dt>
            <dd className="text-[13.5px] text-[var(--bs-muted)] mt-1 leading-relaxed">
              Yes. The source for every web app, Android app and API worker is public at
              github.com/Bansify.
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
};

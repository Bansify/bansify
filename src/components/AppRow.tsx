import React, { useState } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { appHref } from '../data/apps';
import type { AppEntry } from '../data/apps';

const SCALLOP_TONES = ['tone-blue', 'tone-purple', 'tone-mint', 'tone-peach', 'tone-cyan', 'tone-rose'];

function toneForApp(id: string): string {
  let sum = 0;
  for (let i = 0; i < id.length; i += 1) sum += id.charCodeAt(i);
  return SCALLOP_TONES[sum % SCALLOP_TONES.length];
}

const AppLogo: React.FC<{ app: AppEntry }> = ({ app }) => {
  const [failed, setFailed] = useState(false);
  const Icon = app.icon;
  const tone = toneForApp(app.id);

  if (app.logoSrc && !failed) {
    return (
      <span className="bs-scallop-mask w-12 h-12 bg-[var(--bs-subcard-high)] overflow-hidden flex items-center justify-center shrink-0">
        <img
          src={app.logoSrc}
          alt={`${app.name} logo`}
          width={48}
          height={48}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
      </span>
    );
  }

  return (
    <div className={`bs-scallop-badge ${tone} w-12 h-12`}>
      <Icon className="w-[22px] h-[22px]" strokeWidth={1.85} />
    </div>
  );
};

/** One app, one connected Expressive Material You row (mirrors Bansify/accounts .setting-row). */
export const AppRow: React.FC<{ app: AppEntry }> = ({ app }) => {
  const href = appHref(app);
  const isAndroid = app.platform === 'android';

  return (
    <li className="bs-group-row group">
      <div className="flex items-center gap-4 px-4 sm:px-5 py-4 min-h-[76px]">
        <AppLogo app={app} />

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-[16px] font-medium text-[var(--bs-ink)] leading-snug truncate">
              {app.name}
            </h3>
            <span className="text-[12px] text-[var(--bs-muted)] flex items-center gap-1.5">
              <span aria-hidden="true">·</span>
              <span>{isAndroid ? 'Android' : 'Web'}</span>
              {app.badge && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[var(--bs-brand-ink)] font-medium">{app.badge}</span>
                </>
              )}
            </span>
          </div>
          <p className="mt-0.5 text-[13.5px] text-[var(--bs-muted)] truncate">{app.summary}</p>
          {href && (
            <a
              href={href}
              className="mt-1 inline-block text-[12.5px] text-[var(--bs-brand-ink)] hover:underline truncate max-w-full tabular-nums"
              target="_blank"
              rel="noopener noreferrer"
            >
              {isAndroid ? `github.com/Bansify/${app.repo}` : href.replace('https://', '')}
            </a>
          )}
        </div>

        {href && (
          <a
            href={href}
            className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--bs-brand)] hover:bg-[var(--bs-brand-hover)] text-white text-[13.5px] font-semibold px-4 py-2 min-h-[40px] transition-colors whitespace-nowrap"
            target="_blank"
            rel="noopener noreferrer"
            {...(isAndroid ? { download: '' } : {})}
          >
            {isAndroid ? <Download className="w-4 h-4" strokeWidth={1.85} /> : <ArrowUpRight className="w-4 h-4" strokeWidth={1.85} />}
            {isAndroid ? 'Download' : 'Open'}
          </a>
        )}
      </div>
    </li>
  );
};

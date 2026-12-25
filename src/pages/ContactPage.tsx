import React from 'react';
import { Mail, Phone, MessageSquare, ArrowUpRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { COMPANY_INFO } from '../data/companyData';

const DESKS = [
  { label: 'Business', desc: 'Partnerships and enterprise setups', email: COMPANY_INFO.email, tone: 'tone-blue' },
  { label: 'Support', desc: 'Account and product assistance', email: COMPANY_INFO.supportEmail, tone: 'tone-purple' },
  { label: 'Help', desc: 'General questions and feedback', email: COMPANY_INFO.helpEmail, tone: 'tone-mint' },
];

export const ContactPage: React.FC = () => {
  return (
    <div className="max-w-[780px] mx-auto py-4 sm:py-6">
      <Breadcrumbs items={[{ name: 'Contact', path: '/contact' }]} />

      <div className="bs-corner-scallop rounded-[24px] bg-[var(--bs-subcard)] p-5 sm:p-6">
        <div className="relative z-10">
          <h1 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.02em] text-[var(--bs-ink)]">
            Contact
          </h1>
          <p className="text-[14.5px] text-[var(--bs-muted)] mt-1">
            We reply in 2–4 hours.
          </p>
        </div>
      </div>

      <div className="bs-group-list mt-5">
        {DESKS.map((it) => (
          <a
            key={it.email}
            href={`mailto:${it.email}`}
            className="bs-group-row group flex items-center gap-4 px-5 py-4 min-h-[72px]"
          >
            <div className={`bs-scallop-badge ${it.tone} w-10 h-10`}>
              <Mail className="w-[18px] h-[18px]" strokeWidth={1.85} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[15.5px] font-medium text-[var(--bs-ink)]">{it.label}</div>
              <div className="text-[12.5px] text-[var(--bs-muted)]">{it.desc}</div>
            </div>
            <span className="text-[13.5px] font-medium text-[var(--bs-brand-ink)] truncate hidden sm:inline">
              {it.email}
            </span>
            <ArrowUpRight className="w-4 h-4 text-[var(--bs-muted)] group-hover:text-[var(--bs-brand-ink)] shrink-0 transition-colors" strokeWidth={1.85} />
          </a>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mt-5">
        <a
          href={`https://wa.me/${COMPANY_INFO.whatsappNumberOnly}`}
          target="_blank"
          rel="noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#cdefd8] text-[#115c2d] dark:bg-[#1a7f42] dark:text-white text-[14px] font-semibold hover:brightness-95 dark:hover:brightness-110 transition-all"
        >
          <MessageSquare className="w-4 h-4" strokeWidth={1.9} /> WhatsApp
        </a>
        <a
          href={`tel:${COMPANY_INFO.phoneRaw}`}
          className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[var(--bs-brand)] hover:bg-[var(--bs-brand-hover)] text-white text-[14px] font-semibold transition-colors"
        >
          <Phone className="w-4 h-4" strokeWidth={1.9} /> Call
        </a>
      </div>
    </div>
  );
};

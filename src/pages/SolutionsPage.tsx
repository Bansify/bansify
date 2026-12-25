import React from 'react';
import { GraduationCap, Utensils, Store, Building2, ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';

const ITEMS = [
  { icon: GraduationCap, title: 'School ERP', desc: 'Fees, attendance, parent app', price: '₹24,999', tone: 'tone-blue' },
  { icon: Utensils, title: 'Restaurant POS', desc: 'Ordering + QR + billing', price: '₹19,999', tone: 'tone-peach' },
  { icon: Store, title: 'Shop billing', desc: 'Barcode + Khata + storefront', price: '₹14,999', tone: 'tone-mint' },
  { icon: Building2, title: 'Business CRM', desc: 'Leads, invoices, payroll', price: '₹29,999', tone: 'tone-purple' },
];

export const SolutionsPage: React.FC<{ onNavigate: (p: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="py-4 sm:py-6">
      <Breadcrumbs items={[{ name: 'Solutions', path: '/solutions' }]} onNavigate={onNavigate} />

      <div className="bs-corner-scallop rounded-[24px] bg-[var(--bs-subcard)] p-5 sm:p-6">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.02em] text-[var(--bs-ink)]">
            Solutions
          </h1>
          <p className="mt-1 text-[14.5px] text-[var(--bs-muted)]">
            Simple tools for shops, schools and startups.
          </p>
          <p className="mt-3 text-[13.5px] text-[var(--bs-muted)] leading-relaxed">
            These are the four setups we are asked for most often: a school that needs fees, attendance and a
            parent app; a restaurant that needs ordering, QR menus and billing; a shop that needs barcode
            billing and a khata; and a small business that needs leads, invoices and payroll in one place.
            Each one runs on the same Bansify Account, so staff sign in once.
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {ITEMS.map((it) => {
          const Icon = it.icon;
          return (
            <div
              key={it.title}
              className="rounded-[24px] bg-[var(--bs-subcard)] hover:bg-[var(--bs-subcard-high)] p-5 flex items-center gap-4 transition-colors"
            >
              <div className={`bs-scallop-badge ${it.tone} w-12 h-12`}>
                <Icon className="w-[22px] h-[22px]" strokeWidth={1.85} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[16px] font-medium text-[var(--bs-ink)]">{it.title}</div>
                <div className="text-[13px] text-[var(--bs-muted)] mt-0.5">{it.desc}</div>
              </div>
              <span className="text-[15px] font-semibold text-[var(--bs-brand-ink)] tabular-nums shrink-0">
                {it.price}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-6 text-center">
        <a
          href="/contact"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            onNavigate('contact');
          }}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--bs-brand)] hover:bg-[var(--bs-brand-hover)] text-white text-[14px] font-semibold transition-colors"
        >
          Contact for demo <ArrowRight className="w-4 h-4" strokeWidth={2} />
        </a>
      </div>

      <section className="mt-8">
        <h2 className="px-1 mb-3 text-[16px] font-medium text-[var(--bs-ink)]">Common questions</h2>
        <dl className="bs-group-list">
          <div className="bs-group-row px-5 py-4">
            <dt className="text-[15px] font-medium text-[var(--bs-ink)]">Is this a subscription or a one-time price?</dt>
            <dd className="mt-1 text-[13.5px] text-[var(--bs-muted)] leading-relaxed">
              The price shown is the starting setup price for that solution. Recurring cost depends on
              the modules you take and the number of staff accounts, and we confirm it in writing before
              starting.
            </dd>
          </div>
          <div className="bs-group-row px-5 py-4">
            <dt className="text-[15px] font-medium text-[var(--bs-ink)]">Do staff need a separate login for each module?</dt>
            <dd className="mt-1 text-[13.5px] text-[var(--bs-muted)] leading-relaxed">
              No. Every module sits on the same Bansify Account, so one sign-in covers billing,
              attendance, CRM and the rest, with permissions set per person.
            </dd>
          </div>
          <div className="bs-group-row px-5 py-4">
            <dt className="text-[15px] font-medium text-[var(--bs-ink)]">How long does setup take?</dt>
            <dd className="mt-1 text-[13.5px] text-[var(--bs-muted)] leading-relaxed">
              We start with a demo on your own data, then agree a go-live date. Ask for the current
              timeline on the contact page; it depends on how many people and records you need imported.
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
};

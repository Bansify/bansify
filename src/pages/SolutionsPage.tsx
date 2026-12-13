import React from 'react';
import { GraduationCap, Utensils, Store, Building2, ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';

const ITEMS = [
  { icon: GraduationCap, title: 'School ERP', desc: 'Fees, attendance, parent app', price: '₹24,999' },
  { icon: Utensils, title: 'Restaurant POS', desc: 'Ordering + QR + billing', price: '₹19,999' },
  { icon: Store, title: 'Shop billing', desc: 'Barcode + Khata + storefront', price: '₹14,999' },
  { icon: Building2, title: 'Business CRM', desc: 'Leads, invoices, payroll', price: '₹29,999' },
];

export const SolutionsPage: React.FC<{ onNavigate: (p: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <Breadcrumbs items={[{ name: 'Solutions', path: '/solutions' }]} onNavigate={onNavigate} />
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Solutions</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">Simple tools for shops, schools and startups.</p>

      <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-3 max-w-2xl leading-relaxed">
        These are the four setups we are asked for most often: a school that needs fees, attendance and a
        parent app; a restaurant that needs ordering, QR menus and billing; a shop that needs barcode
        billing and a khata; and a small business that needs leads, invoices and payroll in one place.
        Each one runs on the same Bansify Account, so staff sign in once.
      </p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {ITEMS.map((it) => {
          const Icon = it.icon;
          return (
            <div key={it.title} className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-700 dark:text-zinc-300">
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-zinc-900 dark:text-white">{it.title}</div>
                <div className="text-xs text-zinc-500">{it.desc}</div>
              </div>
              <span className="text-xs font-bold text-[#0494f4]">{it.price}</span>
            </div>
          );
        })}
      </div>

      <div className="mt-6 text-center">
        <a href="/contact" onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
          e.preventDefault();
          onNavigate('contact');
        }} className="px-5 py-2 rounded-full bg-[#0494f4] text-white text-sm font-medium hover:bg-[#0077cd]">
          Contact for demo <ArrowRight className="w-4 h-4 inline ml-1" />
        </a>
      </div>

      <section className="mt-10 max-w-2xl mx-auto text-left">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">Common questions</h2>
        <dl className="mt-3 space-y-4">
          <div>
            <dt className="text-sm font-semibold text-zinc-900 dark:text-white">Is this a subscription or a one-time price?</dt>
            <dd className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              The price shown is the starting setup price for that solution. Recurring cost depends on
              the modules you take and the number of staff accounts, and we confirm it in writing before
              starting.
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-zinc-900 dark:text-white">Do staff need a separate login for each module?</dt>
            <dd className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              No. Every module sits on the same Bansify Account, so one sign-in covers billing,
              attendance, CRM and the rest, with permissions set per person.
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-zinc-900 dark:text-white">How long does setup take?</dt>
            <dd className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              We start with a demo on your own data, then agree a go-live date. Ask for the current
              timeline on the contact page; it depends on how many people and records you need imported.
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
};

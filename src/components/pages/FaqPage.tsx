import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Search } from 'lucide-react';
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../ui/breadcrumb';

export const FaqPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [filterQuery, setFilterQuery] = useState('');

  const faqs = [
    {
      q: 'Is IconCraft free for commercial use?',
      a: 'Yes. IconCraft is released under the MIT License. It can be used freely in personal and commercial projects without license fees or mandatory attribution.',
    },
    {
      q: 'How does tree-shaking work?',
      a: 'IconCraft publishes dual ESM and CommonJS exports. Only the icons you explicitly import are bundled into your application at build time.',
    },
    {
      q: 'Can I import custom icons from Figma?',
      a: 'Yes. Drop any SVG file onto the canvas or paste its code in the import modal. IconCraft normalizes the viewBox to 24×24 and cleans path geometry.',
    },
    {
      q: 'Does it support React 19 and Next.js App Router?',
      a: 'Yes. Tested and verified on React 19, React 18, and Next.js 14/15 App Router.',
    },
  ];

  const filteredFaqs = faqs.filter(
    (item) =>
      item.q.toLowerCase().includes(filterQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="max-w-3xl mx-auto py-10 px-4 sm:px-6">
      {/* Breadcrumb */}
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink to="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>FAQ</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Title */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 pb-6 mb-8 text-center">
        <div className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-500 dark:text-neutral-400 mb-2">
          <HelpCircle size={13} strokeWidth={1.5} />
          <span>Frequently asked questions</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
          Common questions
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
          Licensing, performance, tree-shaking, and vector compatibility.
        </p>

        {/* Search */}
        <div className="relative mt-6 max-w-sm mx-auto">
          <Search size={14} strokeWidth={1.75} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Search questions"
            className="w-full h-9 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg pl-9 pr-3 text-xs text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:border-neutral-400 dark:focus:border-neutral-600 transition-colors shadow-2xs"
          />
        </div>
      </div>

      {/* FAQ Accordion List */}
      <div className="space-y-3">
        {filteredFaqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className="rounded-2xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden transition-colors shadow-2xs"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full px-5 py-4 flex items-center justify-between text-left text-xs font-semibold text-neutral-900 dark:text-neutral-100 cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  size={14}
                  strokeWidth={2}
                  className={`text-neutral-400 transition-transform duration-200 shrink-0 ml-3 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed border-t border-neutral-100 dark:border-neutral-800/80 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

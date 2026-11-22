import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Search } from 'lucide-react';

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
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6">
      {/* Title */}
      <div className="border-b border-white/[0.08] light:border-black/[0.08] pb-6 mb-8 text-center">
        <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#85858b] light:text-[#737373] mb-2">
          <HelpCircle size={13} strokeWidth={1.5} />
          <span>Frequently asked questions</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#ededed] light:text-[#171717]">
          Common questions
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-[#a1a1a6] light:text-[#525252]">
          Licensing, performance, tree-shaking, and vector compatibility.
        </p>

        {/* Search */}
        <div className="relative mt-6 max-w-sm mx-auto">
          <Search size={13} strokeWidth={1.5} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#85858b] light:text-[#737373]" />
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Search questions"
            className="w-full h-8 bg-[#19191b] light:bg-[#ffffff] border border-white/[0.08] light:border-black/[0.08] rounded-md pl-8 pr-3 text-xs text-[#ededed] light:text-[#171717] placeholder-[#85858b] light:placeholder-[#737373] focus:outline-none focus:border-white/20 transition-colors"
          />
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-2">
        {filteredFaqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={faq.q}
              className="rounded-lg border border-white/[0.08] light:border-black/[0.08] bg-[#19191b] light:bg-[#ffffff] overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full px-4 py-3 flex items-center justify-between text-left text-xs font-medium text-[#ededed] light:text-[#171717] hover:bg-[#232325] light:hover:bg-[#f4f4f5] transition-colors cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  size={14}
                  strokeWidth={1.5}
                  className={`text-[#85858b] light:text-[#737373] transition-transform duration-150 shrink-0 ml-2 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-4 pb-3.5 text-xs text-[#a1a1a6] light:text-[#525252] leading-relaxed border-t border-white/[0.04] light:border-black/[0.04] pt-2.5">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}

        {filteredFaqs.length === 0 && (
          <p className="text-center text-xs text-[#85858b] light:text-[#737373] py-8 font-mono">
            No matching questions found for "{filterQuery}".
          </p>
        )}
      </div>
    </div>
  );
};

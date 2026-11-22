import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, Search } from 'lucide-react';

export const FaqPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [filterQuery, setFilterQuery] = useState('');

  const faqs = [
    {
      q: 'Is IconCraft free for commercial use?',
      a: 'Yes, 100%. IconCraft is published under the permissive MIT License. You can use it freely in personal projects, commercial products, SaaS applications, client work, and internal tools with no royalty fees or mandatory attribution.',
    },
    {
      q: 'How does Tree-Shaking work with iconcraft-icons?',
      a: 'IconCraft compiles directly with ESM (ECMAScript Modules) exports alongside TypeScript definitions. When you import { Heart } from "iconcraft-icons", modern bundlers like Vite, Next.js, Rollup, and Webpack discard all 2,088 other unimported icons during production builds, resulting in zero bloat.',
    },
    {
      q: 'Can I use custom icons from Figma or Illustrator?',
      a: 'Yes! Open the Studio view and click "Import SVG" or simply drag and drop your SVG files directly onto the canvas. IconCraft sanitizes the vector code and normalizes its viewBox to 24x24 pixels, turning it into a typed React component.',
    },
    {
      q: 'How is IconCraft different from Lucide or Iconoir?',
      a: 'Lucide and Iconoir are great static icon packages. IconCraft combines the massive 2,000+ icon ecosystem with a live interactive web studio featuring real-world UI context previews (testing icons inside active buttons, form inputs, and navbars), a batch selection tray, and a client-side SVG normalizer.',
    },
    {
      q: 'Does it support React 19 and Next.js App Router?',
      a: 'Yes. IconCraft is verified with React 19, React 18, Next.js 14/15 (both Server and Client Components), and Tailwind CSS v4.',
    },
    {
      q: 'Where can I report bugs or request new icons?',
      a: 'You can open issues or submit feature requests directly on our official GitHub repository at https://github.com/raunak-chaurasiya/Iconcraft/issues.',
    },
  ];

  const filteredFaqs = faqs.filter(
    (item) =>
      item.q.toLowerCase().includes(filterQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.2 }}
      className="max-w-3xl mx-auto py-10 px-4 sm:px-6"
    >
      {/* Title */}
      <div className="border-b border-zinc-800/80 light:border-zinc-200 pb-6 mb-8 text-center">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 light:text-emerald-600 mb-2">
          <HelpCircle size={14} />
          <span>FREQUENTLY ASKED QUESTIONS</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-100 light:text-zinc-950">
          Got questions? We have answers.
        </h1>
        <p className="mt-2 text-sm text-zinc-400 light:text-zinc-600">
          Everything you need to know about licensing, performance, tree-shaking, and vector compatibility.
        </p>

        {/* FAQ Search */}
        <div className="relative mt-6 max-w-md mx-auto">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Search questions..."
            className="w-full bg-zinc-900 light:bg-zinc-100 border border-zinc-800 light:border-zinc-300 rounded-xl pl-9 pr-4 py-2 text-xs text-zinc-200 light:text-zinc-900 placeholder-zinc-500 focus:outline-none focus:border-zinc-700 light:focus:border-zinc-400 transition-colors"
          />
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {filteredFaqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={faq.q}
              className="rounded-xl border border-zinc-800/80 light:border-zinc-200 bg-zinc-900/40 light:bg-zinc-50 overflow-hidden transition-colors"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full px-5 py-4 flex items-center justify-between text-left text-sm font-semibold text-zinc-200 light:text-zinc-900 hover:text-white light:hover:text-black transition-colors cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  size={16}
                  className={`text-zinc-400 transition-transform duration-200 shrink-0 ml-2 ${
                    isOpen ? 'rotate-180 text-emerald-400' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-4 text-xs text-zinc-400 light:text-zinc-600 leading-relaxed border-t border-zinc-800/40 light:border-zinc-200/60 pt-3">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {filteredFaqs.length === 0 && (
          <p className="text-center text-xs text-zinc-500 py-8">
            No matching questions found for "{filterQuery}".
          </p>
        )}
      </div>
    </motion.div>
  );
};

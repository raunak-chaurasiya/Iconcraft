import * as React from 'react';
import { motion } from 'framer-motion';
import * as Accordion from '@radix-ui/react-accordion';
import { Minus, Plus } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface FAQChatItem {
  id: number;
  question: string;
  answer: string;
  category?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

interface FaqAccordionProps {
  data: FAQChatItem[];
  className?: string;
  timestamp?: string;
  defaultValue?: string;
  questionClassName?: string;
  answerClassName?: string;
}

export function FaqAccordion({
  data,
  className,
  timestamp,
  defaultValue,
  questionClassName,
  answerClassName,
}: FaqAccordionProps) {
  const [openItem, setOpenItem] = React.useState<string | null>(defaultValue ?? null);

  return (
    <div className={cn('space-y-3', className)}>
      {timestamp && (
        <div className="mb-3 font-mono text-[11px] text-[#121212]/50 dark:text-[#F5F5F5]/50">
          {timestamp}
        </div>
      )}

      <Accordion.Root
        type="single"
        collapsible
        value={openItem || ''}
        onValueChange={(value) => setOpenItem(value || null)}
        className="space-y-3"
      >
        {data.map((item) => {
          const itemValue = item.id.toString();
          const isOpen = openItem === itemValue;

          return (
            <Accordion.Item value={itemValue} key={item.id} className="group">
              <Accordion.Header>
                <Accordion.Trigger className="flex w-full items-center justify-between gap-3 text-left cursor-pointer focus:outline-none">
                  <div
                    className={cn(
                      'relative flex flex-col gap-1 rounded-2xl rounded-bl-sm border px-4 py-3 transition-colors max-w-[88%] sm:max-w-[82%]',
                      isOpen
                        ? 'border-[#121212]/25 dark:border-[#F5F5F5]/25 bg-[#121212]/[0.07] dark:bg-[#F5F5F5]/[0.1] text-[#121212] dark:text-[#F5F5F5]'
                        : 'border-[#121212]/12 dark:border-[#F5F5F5]/14 bg-[#121212]/[0.03] dark:bg-[#F5F5F5]/[0.04] hover:border-[#121212]/25 dark:hover:border-[#F5F5F5]/25 text-[#121212] dark:text-[#F5F5F5]',
                      questionClassName
                    )}
                  >
                    {item.icon && (
                      <span
                        className={cn(
                          'absolute -top-2.5 flex h-5 w-5 items-center justify-center rounded-full border border-[#121212]/15 dark:border-[#F5F5F5]/18 bg-[#F5F5F5] dark:bg-[#121212] text-[#121212] dark:text-[#F5F5F5] shadow-2xs',
                          item.iconPosition === 'right' ? '-right-2' : '-left-2'
                        )}
                        style={{
                          transform: item.iconPosition === 'right' ? 'rotate(7deg)' : 'rotate(-4deg)',
                        }}
                      >
                        {item.icon}
                      </span>
                    )}

                    {item.category && (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#121212]/45 dark:text-[#F5F5F5]/45">
                        {item.category}
                      </span>
                    )}
                    <span className="text-xs sm:text-sm font-medium leading-snug">
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors',
                      isOpen
                        ? 'border-[#121212] dark:border-[#F5F5F5] bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212]'
                        : 'border-[#121212]/12 dark:border-[#F5F5F5]/14 bg-[#F5F5F5] dark:bg-[#121212] text-[#121212]/60 dark:text-[#F5F5F5]/60 group-hover:text-[#121212] dark:group-hover:text-[#F5F5F5]'
                    )}
                  >
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                    ) : (
                      <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                    )}
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>

              <Accordion.Content asChild forceMount>
                <motion.div
                  initial={false}
                  animate={isOpen ? 'open' : 'collapsed'}
                  variants={{
                    open: { opacity: 1, height: 'auto' },
                    collapsed: { opacity: 0, height: 0 },
                  }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="ml-6 sm:ml-12 mt-2 pb-1 flex justify-end sm:justify-start">
                    <div
                      className={cn(
                        'max-w-xl rounded-2xl rounded-tl-sm bg-[#121212] dark:bg-[#F5F5F5] px-4 py-3 text-xs sm:text-[13px] leading-relaxed text-[#F5F5F5] dark:text-[#121212] shadow-2xs',
                        answerClassName
                      )}
                    >
                      {item.answer}
                    </div>
                  </div>
                </motion.div>
              </Accordion.Content>
            </Accordion.Item>
          );
        })}
      </Accordion.Root>
    </div>
  );
}

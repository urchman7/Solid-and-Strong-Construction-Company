import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown, HelpCircle, MessageCircle, Search } from 'lucide-react';
import { DEFAULT_FAQS } from '../data/defaultData';
import { formatWhatsAppDigits } from '../lib/cmsService';
import type { FaqItem, PageRoute, SiteConfig } from '../types';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';

interface FaqViewProps {
  siteConfig: SiteConfig;
  onNavigate: (page: PageRoute) => void;
}

const FAQ_CATEGORIES: ('All' | FaqItem['category'])[] = [
  'All',
  'Cost & BOQ',
  'Engineering & Quality',
  'Timelines & Contracts',
  'Permits & Regions',
];

export default function FaqView({ siteConfig, onNavigate }: FaqViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FaqItem['category']>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string>(DEFAULT_FAQS[0]?.id ?? '');

  const visibleFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DEFAULT_FAQS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-slate-200 pb-8 space-y-3">
        <p className="text-xs font-semibold tracking-wide text-[#0C3B82]">
          Client Planning Guide &amp; Answers
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#08295E]">
          Frequently Asked Construction Questions
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
          Clear answers on Naira (₦) Bills of Quantities, COREN engineering supervision, milestone payments, building permits, and remote monitoring across Nigeria.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions (e.g. BOQ, COREN, Lagos, milestone, diaspora, approvals)..."
            aria-label="Search frequently asked questions"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0C3B82]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#08295E] text-white border-[#08295E]'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-[#0F172A] hover:border-[#0F172A] hover:text-[#F5B400]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {visibleFaqs.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
            <HelpCircle className="w-8 h-8 text-[#0C3B82] mx-auto" />
            <p className="font-display text-lg font-bold text-[#08295E]">
              No matching FAQ entries found
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-lg bg-[#08295E] text-white text-xs font-semibold cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          visibleFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <article
                key={faq.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden transition-colors hover:border-slate-300"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  className="w-full text-left px-6 py-5 flex items-start justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-[#0C3B82]">{faq.category}</span>
                    <h2 className="font-display text-base sm:text-lg font-bold text-[#08295E]">
                      {faq.question}
                    </h2>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 mt-1 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#08295E]' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
                      className="px-6 pb-6 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })
        )}
      </div>

      {/* Bottom Direct Desk Card */}
      <section className="bg-[#08295E] text-white rounded-2xl p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <p className="text-xs font-semibold text-[#F5B400]">Need Project-Specific Clarification?</p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            Speak Directly With Our Estimation &amp; Civil Desk
          </h2>
          <p className="text-sm text-slate-200">
            Share your plot coordinates or architectural plans to receive a structured tender assessment from {siteConfig.companyName}.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href={`https://wa.me/${formatWhatsAppDigits(siteConfig.whatsappNumber)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold btn-reactive"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Desk
          </a>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F5B400] hover:bg-[#0F172A] hover:text-[#F5B400] text-[#08295E] text-sm font-bold btn-reactive cursor-pointer"
          >
            Request Quote
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}

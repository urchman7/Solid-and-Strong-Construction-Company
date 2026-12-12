import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, User, X } from 'lucide-react';
import type { PostCategory, PostItem } from '../types';
import { ARCHITECTURAL_EASE, RevealBlock, RevealImageFrame } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface UpdatesViewProps {
  posts: PostItem[];
}

const CATEGORIES: ('All' | PostCategory)[] = [
  'All',
  'Site Update',
  'Milestone',
  'Engineering',
  'Company News',
];

export function UpdatesView({ posts }: UpdatesViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | PostCategory>('All');
  const [activePost, setActivePost] = useState<PostItem | null>(null);

  const visible = posts.filter((p) =>
    selectedCategory === 'All' ? true : p.category === selectedCategory
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#0C3B82] mb-1.5">
            Field Dispatches &amp; Articles
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#08295E]">
            Site Updates &amp; Company News
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl w-full md:w-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 sm:px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#08295E] text-white'
                  : 'text-slate-600 hover:bg-[#0F172A] hover:text-[#F5B400]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <p className="font-display text-lg font-bold text-[#08295E]">
            No updates published in this category yet
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visible.map((post, idx) => (
            <RevealBlock key={post.id} delay={Math.min(idx * 0.05, 0.25)} className="h-full">
              <article
                onClick={() => setActivePost(post)}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden card-reactive cursor-pointer flex flex-col h-full"
              >
                <RevealImageFrame className="aspect-[16/10] w-full bg-slate-100">
                  <SafeImage
                    src={post.imageUrl}
                    alt={post.title}
                    fallbackTitle={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                  />
                </RevealImageFrame>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className="font-semibold text-[#0C3B82]">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.publishedDate}</span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#08295E] leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-2.5 line-clamp-3 flex-1">
                    {post.excerpt}
                  </p>
                  <p className="text-xs font-medium text-slate-500 mt-4 pt-3 border-t border-slate-100">
                    By {post.authorName}
                  </p>
                </div>
              </article>
            </RevealBlock>
          ))}
        </div>
      )}

      <AnimatePresence>
        {activePost && (
          <motion.div
            key="updates-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            onClick={() => setActivePost(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.26, ease: ARCHITECTURAL_EASE }}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/9] w-full bg-slate-900 overflow-hidden">
              <SafeImage
                src={activePost.imageUrl}
                alt={activePost.title}
                fallbackTitle={activePost.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-950/70 text-white hover:bg-slate-950 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span className="font-bold text-[#0C3B82]">{activePost.category}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {activePost.publishedDate}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <User className="w-3.5 h-3.5" />
                  {activePost.authorName}
                </span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#08295E]">
                {activePost.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
                {activePost.content}
              </p>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

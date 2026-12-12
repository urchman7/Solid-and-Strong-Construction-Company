import { useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { HardHat, Menu, X } from 'lucide-react';
import type { PageRoute, SiteConfig } from '../types';
import { SocialLinksBar } from './SocialLinksBar';

interface HeaderProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  companyName: string;
  siteConfig?: SiteConfig;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'gallery', label: 'Gallery' },
];

export function Header({ activePage, onNavigate, companyName, siteConfig }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const baseProgress = useTransform(scrollYProgress, [0, 1], [0.05, 1]);
  const scaleX = useSpring(baseProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#08295E]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 md:gap-4 lg:gap-8">
        {/* Zone 1: Brand mark with subtitle directly below */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="group flex items-center gap-2 sm:gap-2.5 text-left min-w-0 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B400] rounded-lg py-1 cursor-pointer"
          aria-label={companyName}
        >
          <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#F5B400] text-[#08295E] flex items-center justify-center shrink-0 shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
            <HardHat className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.2} />
          </span>
          <span className="flex flex-col leading-none min-w-0">
            <span className="font-display text-[13px] sm:text-[15px] font-extrabold tracking-tight text-white whitespace-nowrap group-hover:text-[#F5B400] transition-colors">
              SOLID AND STRONG&apos;S
            </span>
            <span className="text-[10px] sm:text-[11px] font-medium tracking-wide text-slate-300 whitespace-nowrap mt-0.5">
              Construction Company Limited
            </span>
          </span>
        </button>

        {/* Zone 2: Public Navigation Links (Admin hidden from header nav) */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`group relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B400] rounded cursor-pointer ${
                  isActive ? 'text-[#F5B400]' : 'text-slate-200 hover:text-[#F5B400]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 bottom-0 h-0.5 bg-[#F5B400] rounded-full transition-all duration-200 origin-center ${
                    isActive
                      ? 'opacity-100 scale-x-100'
                      : 'opacity-0 scale-x-0 group-hover:opacity-80 group-hover:scale-x-100'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 lg:px-5 py-2 lg:py-2.5 rounded-full bg-[#F5B400] hover:bg-[#0F172A] hover:text-[#F5B400] border border-transparent hover:border-[#F5B400] text-[#08295E] text-xs lg:text-sm font-bold btn-reactive hover:shadow-md whitespace-nowrap shrink-0 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Contact Us
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Scroll Reading Progress Bar below Header */}
      <div className="w-full h-[3px] bg-[#0C3B82]/55 overflow-hidden" aria-hidden="true">
        <motion.div
          style={{ scaleX }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#F5B400] via-[#FFD84D] to-[#F5B400]"
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#061E46] border-t border-white/10 px-4 py-4 space-y-1 max-h-[calc(100dvh-4.25rem)] overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`w-full text-left px-4 py-3 min-h-[44px] rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                activePage === item.id
                  ? 'bg-[#0F172A] text-[#F5B400]'
                  : 'text-slate-200 hover:bg-[#0F172A] hover:text-[#F5B400]'
              }`}
            >
              {item.label}
            </button>
          ))}
          {[
            { id: 'map' as const, label: 'Interactive Site Map' },
            { id: 'updates' as const, label: 'Site Updates & News' },
            { id: 'faq' as const, label: 'Project FAQs' },
          ].map((extra) => (
            <button
              key={extra.id}
              type="button"
              onClick={() => handleNav(extra.id)}
              className={`w-full text-left px-4 py-3 min-h-[44px] rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                activePage === extra.id
                  ? 'bg-[#0F172A] text-[#F5B400]'
                  : 'text-slate-200 hover:bg-[#0F172A] hover:text-[#F5B400]'
              }`}
            >
              {extra.label}
            </button>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="w-full py-3 min-h-[44px] rounded-lg bg-[#F5B400] hover:bg-[#0F172A] hover:text-[#F5B400] border border-transparent hover:border-[#F5B400] text-[#08295E] text-sm font-bold text-center transition-colors cursor-pointer"
            >
              Contact Us
            </button>
          </div>
          {siteConfig && (
            <div className="pt-3 mt-2 border-t border-white/10 space-y-2 px-1">
              <p className="text-xs font-semibold text-slate-300">Connect on Social Media</p>
              <SocialLinksBar
                siteConfig={siteConfig}
                variant="dark"
                hideWhatsApp={activePage === 'home'}
              />
            </div>
          )}
        </div>
      )}
    </header>
  );
}

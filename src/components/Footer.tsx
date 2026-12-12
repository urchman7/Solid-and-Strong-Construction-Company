import { HardHat, Lock, Mail, MapPin, Phone } from 'lucide-react';
import type { PageRoute, SiteConfig } from '../types';
import { SocialLinksBar } from './SocialLinksBar';

interface FooterProps {
  siteConfig: SiteConfig;
  onNavigate: (page: PageRoute) => void;
  hideWhatsApp?: boolean;
}

export function Footer({ siteConfig, onNavigate, hideWhatsApp = false }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#061E46] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3 group w-fit">
            <span className="w-10 h-10 rounded-lg bg-[#F5B400] text-[#08295E] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3">
              <HardHat className="w-5 h-5" strokeWidth={2.2} />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-base sm:text-lg font-extrabold tracking-tight text-white">
                SOLID AND STRONG&apos;S
              </span>
              <span className="text-xs font-medium tracking-wide text-slate-300 mt-1">
                Construction Company Limited
              </span>
            </div>
          </div>
          <p className="text-sm text-slate-300/90 leading-relaxed max-w-md">
            {siteConfig.tagline} Delivering commercial towers, residential estates, and civil engineering infrastructure with verifiable structural quality.
          </p>
          <p className="text-xs font-mono text-slate-400">
            Corporate Registration: {siteConfig.rcNumber} · Safety Record: {siteConfig.safetyCompliance}
          </p>
          <div className="pt-2 space-y-2">
            <p className="text-xs font-semibold text-white">Follow Our Engineering Channels</p>
            <SocialLinksBar siteConfig={siteConfig} variant="dark" hideWhatsApp={hideWhatsApp} />
          </div>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h3 className="text-sm font-bold text-white">Company Navigation</h3>
          <ul className="space-y-2 text-sm">
            {[
              { id: 'home' as const, label: 'Home Overview' },
              { id: 'about' as const, label: 'About Us & Leadership' },
              { id: 'services' as const, label: 'Engineering Services' },
              { id: 'projects' as const, label: 'Concluded & Ongoing Projects' },
              { id: 'gallery' as const, label: 'Photo & Video Gallery' },
              { id: 'map' as const, label: 'Interactive Site Map' },
              { id: 'updates' as const, label: 'Site Updates & News' },
              { id: 'faq' as const, label: 'Client Construction FAQs' },
            ].map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="hover:text-[#F5B400] hover:translate-x-1 transition-all duration-200 cursor-pointer text-left"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3">
          <h3 className="text-sm font-bold text-white">Headquarters &amp; Direct Contact</h3>
          <ul className="space-y-2.5 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#F5B400] shrink-0 mt-0.5" />
              <span>{siteConfig.hqAddress}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#F5B400] shrink-0" />
              <a
                href={`tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`}
                className="tabular-nums hover:text-[#F5B400] transition-colors"
              >
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#F5B400] shrink-0" />
              <a
                href={`mailto:${siteConfig.email}`}
                className="hover:text-[#F5B400] transition-colors"
              >
                {siteConfig.email}
              </a>
            </li>
          </ul>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center px-4 py-2.5 rounded-lg bg-[#F5B400] hover:bg-[#0F172A] hover:text-[#F5B400] border border-transparent hover:border-[#F5B400] text-[#08295E] text-xs font-bold shadow-sm btn-reactive cursor-pointer"
            >
              Send Project Brief on WhatsApp
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 text-center sm:text-left">
          <span>
            &copy; {year} {siteConfig.companyName}. All rights reserved.
          </span>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 sm:gap-4">
            <span>Site map powered by Google Maps Platform</span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <a
              href="#admin"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('admin');
              }}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-[#F5B400] transition-colors cursor-pointer"
            >
              <Lock className="w-3 h-3" />
              Admin Portal
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

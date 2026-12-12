import { formatWhatsAppDigits } from '../lib/cmsService';
import type { SiteConfig } from '../types';

interface SocialLinksBarProps {
  siteConfig: SiteConfig;
  variant?: 'dark' | 'light';
  orientation?: 'horizontal' | 'vertical';
  showLabels?: boolean;
  hideWhatsApp?: boolean;
  className?: string;
}

interface SocialItem {
  id: string;
  label: string;
  href: string;
  renderIcon: () => React.JSX.Element;
}

export function buildSocialLinks(
  siteConfig: SiteConfig,
  hideWhatsApp = false
): SocialItem[] {
  const waDigits = formatWhatsAppDigits(siteConfig.whatsappNumber);
  const waUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    `Hello ${siteConfig.companyName}, I would like to connect regarding a construction project.`
  )}`;

  const candidates: SocialItem[] = [
    {
      id: 'facebook',
      label: 'Facebook',
      href: siteConfig.socialFacebook || 'https://www.facebook.com/solidandstrongs',
      renderIcon: () => (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M13.5 21v-7.6h2.55l.38-2.96H13.5V8.55c0-.86.24-1.44 1.47-1.44h1.57V4.46c-.27-.04-1.2-.12-2.28-.12-2.26 0-3.8 1.38-3.8 3.91v2.19H7.9v2.96h2.56V21h3.04Z" />
        </svg>
      ),
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: siteConfig.socialInstagram || 'https://www.instagram.com/solidandstrongs',
      renderIcon: () => (
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 fill-none stroke-current"
          strokeWidth={1.9}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
        </svg>
      ),
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: siteConfig.socialLinkedin || 'https://www.linkedin.com/company/solidandstrongs',
      renderIcon: () => (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M6.94 8.5a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44ZM5.44 10h3v8.5h-3V10Zm4.82 0h2.88v1.16h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.6v4.3h-3v-3.81c0-.91-.02-2.08-1.27-2.08-1.27 0-1.46.99-1.46 2.01v3.88h-3V10Z" />
        </svg>
      ),
    },
    {
      id: 'x',
      label: 'X (Twitter)',
      href: siteConfig.socialX || 'https://x.com/solidandstrongs',
      renderIcon: () => (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      ),
    },
    {
      id: 'youtube',
      label: 'YouTube',
      href: siteConfig.socialYoutube || 'https://www.youtube.com/@solidandstrongs',
      renderIcon: () => (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.26 5 12 5 12 5s-6.26 0-7.82.42a2.5 2.5 0 0 0-1.76 1.77C2 8.76 2 12 2 12s0 3.24.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.74 19 12 19 12 19s6.26 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.24 22 12 22 12s0-3.24-.42-4.81ZM10 15V9l5.2 3L10 15Z" />
        </svg>
      ),
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      href: siteConfig.socialTiktok || 'https://www.tiktok.com/@solidandstrongs',
      renderIcon: () => (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-2.88-2.88c.32 0 .63.05.92.15V9.4a6.34 6.34 0 0 0-.92-.07 6.34 6.34 0 1 0 6.34 6.34V8.81a8.2 8.2 0 0 0 4.78 1.52V6.89a4.83 4.83 0 0 1-1.02-.2Z" />
        </svg>
      ),
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      href: waUrl,
      renderIcon: () => (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M12.04 2a9.92 9.92 0 0 0-8.46 15.12L2 22l5.02-1.54A9.93 9.93 0 1 0 12.04 2Zm5.78 14.07c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.91-.12-.45-.14-1.02-.33-1.75-.64-3.07-1.33-5.08-4.44-5.23-4.65-.15-.2-1.25-1.66-1.25-3.17s.79-2.25 1.07-2.55c.28-.31.61-.39.82-.39h.59c.19 0 .45-.07.7.53.26.62.88 2.15.96 2.31.08.15.13.34.03.54-.1.2-.15.33-.31.51-.15.18-.32.4-.46.54-.15.15-.31.32-.13.62.18.31.79 1.3 1.7 2.11 1.17 1.04 2.16 1.37 2.47 1.52.31.15.49.13.67-.08.18-.2.77-.9.97-1.21.21-.31.41-.26.7-.15.28.1 1.8.85 2.11 1.01.31.15.51.23.59.36.08.13.08.76-.16 1.44Z" />
        </svg>
      ),
    },
  ];

  return candidates.filter(
    (item) => Boolean(item.href && item.href.trim()) && (!hideWhatsApp || item.id !== 'whatsapp')
  );
}

export function SocialLinksBar({
  siteConfig,
  variant = 'dark',
  orientation = 'horizontal',
  showLabels = false,
  hideWhatsApp = false,
  className = '',
}: SocialLinksBarProps) {
  const links = buildSocialLinks(siteConfig, hideWhatsApp);

  const itemStyles =
    variant === 'dark'
      ? 'bg-white/10 border border-white/15 text-white hover:bg-[#0F172A] hover:text-[#F5B400] hover:border-[#F5B400]'
      : 'bg-white border border-slate-200 text-[#08295E] hover:bg-[#0F172A] hover:text-[#F5B400] hover:border-[#0F172A]';

  return (
    <div
      className={`flex ${
        orientation === 'vertical' ? 'flex-col' : 'flex-wrap items-center'
      } gap-2 ${className}`}
      role="navigation"
      aria-label="Social media channels"
    >
      {links.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          title={`Follow ${siteConfig.companyName} on ${item.label}`}
          aria-label={`Follow us on ${item.label}`}
          className={`inline-flex items-center justify-center ${
            showLabels ? 'gap-2 px-3 py-2 rounded-lg text-xs font-semibold' : 'w-9 h-9 rounded-lg'
          } btn-reactive cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B400] ${itemStyles}`}
        >
          {item.renderIcon()}
          {showLabels && <span>{item.label}</span>}
        </a>
      ))}
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { formatWhatsAppDigits } from '../lib/cmsService';

interface FloatingWhatsAppButtonProps {
  whatsappNumber: string;
  companyName: string;
}

export function FloatingWhatsAppButton({
  whatsappNumber,
  companyName,
}: FloatingWhatsAppButtonProps) {
  const [isScrolling, setIsScrolling] = useState(false);
  const stopTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const triggerScrollBlink = () => {
      setIsScrolling(true);
      if (stopTimerRef.current !== null) {
        window.clearTimeout(stopTimerRef.current);
      }
      stopTimerRef.current = window.setTimeout(() => {
        setIsScrolling(false);
        stopTimerRef.current = null;
      }, 500);
    };

    window.addEventListener('scroll', triggerScrollBlink, { passive: true });
    document.addEventListener('scroll', triggerScrollBlink, { passive: true, capture: true });
    window.addEventListener('touchmove', triggerScrollBlink, { passive: true });

    return () => {
      window.removeEventListener('scroll', triggerScrollBlink);
      document.removeEventListener('scroll', triggerScrollBlink, { capture: true });
      window.removeEventListener('touchmove', triggerScrollBlink);
      if (stopTimerRef.current !== null) {
        window.clearTimeout(stopTimerRef.current);
      }
    };
  }, []);

  const digits = formatWhatsAppDigits(whatsappNumber);
  const prefilledText = encodeURIComponent(
    `Hello ${companyName}, I would like to discuss a construction project inquiry.`
  );
  const href = `https://wa.me/${digits}?text=${prefilledText}`;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 pb-[env(safe-area-inset-bottom)] z-50 flex items-center justify-end pointer-events-none">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp (${whatsappNumber})`}
        className={`group pointer-events-auto relative flex items-center justify-center gap-0 hover:gap-3 focus-visible:gap-3 min-w-[52px] min-h-[52px] rounded-full bg-[#16A34A] hover:bg-[#0F172A] text-white hover:text-[#22C55E] p-3.5 sm:px-4 sm:py-3.5 shadow-[0_12px_30px_-6px_rgba(15,23,42,0.45)] hover:shadow-[0_18px_38px_-6px_rgba(15,23,42,0.65)] ring-4 ring-[#0F172A]/15 hover:ring-[#22C55E] hover:-translate-y-1 hover:scale-105 focus-visible:-translate-y-1 focus-visible:outline-none focus-visible:ring-[#F5B400] transition-all duration-200 cursor-pointer ${
          isScrolling ? 'whatsapp-scroll-blink' : ''
        }`}
      >
        {isScrolling && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#22C55E]/50 animate-ping pointer-events-none"
          />
        )}
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs sm:text-sm font-bold opacity-0 group-hover:max-w-[220px] group-hover:opacity-100 group-focus-visible:max-w-[220px] group-focus-visible:opacity-100 transition-all duration-300 ease-out">
          WhatsApp · {whatsappNumber}
        </span>
        <span className="relative flex items-center justify-center shrink-0">
          <MessageCircle className="w-6 h-6 transition-transform duration-200 group-hover:rotate-6" />
        </span>
      </a>
    </div>
  );
}

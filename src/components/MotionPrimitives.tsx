import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView } from 'motion/react';

export const ARCHITECTURAL_EASE = [0.16, 1, 0.3, 1] as const;

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function RevealBlock({
  children,
  className = '',
  delay = 0,
  yOffset = 10,
}: RevealBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0.65, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{ duration: 0.28, delay: Math.min(delay, 0.12), ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface RevealImageFrameProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function RevealImageFrame({
  children,
  className = '',
  delay = 0,
}: RevealImageFrameProps) {
  return (
    <motion.div
      initial={{ opacity: 0.92, scale: 1.02 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{ duration: 0.32, delay: Math.min(delay, 0.1), ease: ARCHITECTURAL_EASE }}
      className={`img-architectural-frame ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedMetricValueProps {
  value: number;
  suffix?: string;
}

export function AnimatedMetricValue({ value, suffix = '' }: AnimatedMetricValueProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (!isInView) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(value);
      return;
    }

    let rafId = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

interface AnimatedProgressBarProps {
  percent: number;
  barClassName?: string;
  trackClassName?: string;
}

export function AnimatedProgressBar({
  percent,
  barClassName = 'bg-[#F5B400]',
  trackClassName = 'h-1.5 bg-slate-100 rounded-full overflow-hidden',
}: AnimatedProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, percent));

  return (
    <div className={trackClassName}>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: clamped / 100 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: ARCHITECTURAL_EASE }}
        className={`h-full w-full rounded-full origin-left ${barClassName}`}
      />
    </div>
  );
}

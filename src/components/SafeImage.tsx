import { useEffect, useState } from 'react';
import { Building2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

function getAlignedObjectPosition(src: string): string {
  if (src.includes('pexels-rk-photography-36453960')) {
    return 'object-[50%_14%]';
  }
  if (src.includes('1.17.00_AM2_15f43e74')) {
    return 'object-[50%_20%]';
  }
  if (src.includes('1.17.00_AM3_24514abf')) {
    return 'object-[50%_30%]';
  }
  if (src.includes('1.16.59_AM_572e736e')) {
    return 'object-[50%_32%]';
  }
  if (src.includes('1.17.00_AM7_dbf5cdd3')) {
    return 'object-[50%_35%]';
  }
  if (src.includes('duplex-brick-completed')) {
    return 'object-[50%_24%]';
  }
  if (src.includes('cantilever-pavilion-build')) {
    return 'object-[50%_25%]';
  }
  if (src.includes('foundation-rebar-grid')) {
    return 'object-[50%_40%]';
  }
  if (src.includes('column-pad-footings')) {
    return 'object-[50%_58%]';
  }
  if (src.includes('civil-culvert-wingwall')) {
    return 'object-[50%_52%]';
  }
  if (src.includes('commercial-complex-day') || src.includes('commercial-superstructure-scaffold')) {
    return 'object-[50%_38%]';
  }
  if (src.includes('duplex-glass-balcony') || src.includes('duplex-gated-white')) {
    return 'object-[50%_42%]';
  }
  return '';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(priority);

  useEffect(() => {
    setFailed(false);
    setLoaded(priority);
  }, [src, priority]);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#08295E] via-[#0C3B82] to-[#134E9E] text-white/90 p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-10 h-10 text-[#F5B400] mb-2" strokeWidth={1.6} />
        {fallbackTitle && (
          <span className="text-xs font-medium text-center text-white/80 line-clamp-2 max-w-[200px]">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  const alignmentClass = getAlignedObjectPosition(src);
  const revealClass = priority || loaded ? 'opacity-100' : 'opacity-0';

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`transition-opacity duration-500 ease-out ${revealClass} ${className} ${alignmentClass}`.trim()}
    />
  );
}

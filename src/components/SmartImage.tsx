import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'lazy' | 'eager';
}

export default function SmartImage({ src, alt, className = '', wrapperClassName = '', loading = 'lazy' }: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-brand-100 ${wrapperClassName}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          className={`h-full w-full object-cover ${className}`}
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center bg-grad-brand"
          role="img"
          aria-label={alt}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-10 w-10 text-white/80">
            <rect x="3" y="4" width="18" height="14" rx="2" />
            <path d="M3 14l4-4 4 4 3-3 7 6" />
            <circle cx="9" cy="9" r="1.5" />
          </svg>
        </div>
      )}
    </div>
  );
}

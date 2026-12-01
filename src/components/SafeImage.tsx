import React, { useState } from 'react';
import { Smartphone } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'Smartphone visual'}
        className={`flex flex-col items-center justify-center gap-2 bg-light-surface-container text-light-on-surface-variant border border-light-outline-variant ${className}`}
      >
        <Smartphone className="w-8 h-8 text-light-outline" aria-hidden="true" />
        {(fallbackLabel || alt) && (
          <span className="font-label text-label-sm text-center px-3 line-clamp-2">
            {fallbackLabel || alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

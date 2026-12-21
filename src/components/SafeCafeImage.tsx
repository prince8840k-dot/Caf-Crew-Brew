import React, { useState } from 'react';
import { Coffee } from 'lucide-react';

interface SafeCafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export const SafeCafeImage: React.FC<SafeCafeImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-br from-[#FDE7A3] via-[#FFF9EF] to-[#F7C12B] text-[#1C1512]"
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-full border-2 border-[#1C1512] bg-[#FFF9EF] flex items-center justify-center">
          <Coffee className="w-6 h-6 text-[#1C1512]" aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <p className="font-display font-bold text-sm leading-snug">{fallbackTitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

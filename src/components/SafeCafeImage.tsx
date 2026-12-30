import React, { useState } from 'react';
import { Pizza } from 'lucide-react';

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
        className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-br from-[#F2B134] via-[#FFF8EE] to-[#F6CF75] text-[#1A1512]"
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-full border-2 border-[#1A1512] bg-[#C83226] text-[#FFF8EE] flex items-center justify-center">
          <Pizza className="w-6 h-6" aria-hidden="true" />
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

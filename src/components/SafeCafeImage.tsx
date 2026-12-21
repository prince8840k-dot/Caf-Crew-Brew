import React, { useState } from 'react';
import { Coffee } from 'lucide-react';

interface SafeCafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
  cropSide?: 'left' | 'right';
  innerTransform?: string;
}

export const SafeCafeImage: React.FC<SafeCafeImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackTitle,
  cropSide,
  innerTransform,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-br from-[#F7F1E5] via-[#FFFDF9] to-[#E8DEC8] text-[#163226]"
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-full border border-[#A8642A] bg-[#163226] text-[#F7F1E5] flex items-center justify-center">
          <Coffee className="w-5 h-5" aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <p className="font-editorial font-bold text-base leading-snug">{fallbackTitle}</p>
        )}
      </div>
    );
  }

  if (cropSide) {
    return (
      <div className="relative w-full h-full overflow-hidden">
        <div className={`w-full h-full ${innerTransform ?? ''}`}>
          <img
            src={src}
            alt={alt}
            loading={loading}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`absolute inset-y-0 ${
              cropSide === 'left' ? 'left-[-2%]' : 'right-[-2%]'
            } w-[208%] max-w-none h-full object-cover object-center`}
          />
        </div>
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

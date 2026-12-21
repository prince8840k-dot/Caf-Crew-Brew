import React, { useId } from 'react';

/**
 * Custom SVG recreation of Cafe Legato's circular jet-black emblem badge
 * with arched "CAFE" lettering at the top and script "Legato" in the center.
 */
export const LegatoEmblemBadge: React.FC<{
  size?: 'sm' | 'lg';
  className?: string;
}> = ({ size = 'sm', className = '' }) => {
  const uniqueId = useId();
  const pathId = `legato-arc-${uniqueId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const dim = size === 'sm' ? 'w-10 h-10' : 'w-24 h-24 sm:w-28 sm:h-28';

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dim} shrink-0 ${className}`}
      role="img"
      aria-label="Cafe Legato circular emblem"
    >
      <defs>
        <path id={pathId} d="M 24,58 A 36,36 0 1,1 96,58" fill="none" />
      </defs>
      {/* Jet-black circular badge */}
      <circle cx="60" cy="60" r="57" fill="#141414" />
      {/* Subtle brushed brass outer trim */}
      <circle
        cx="60"
        cy="60"
        r="52"
        stroke="#C89648"
        strokeWidth="1.6"
        strokeOpacity="0.9"
      />
      {/* Arched CAFE text at top */}
      <text
        fill="#F7F1E5"
        fontSize="12"
        fontWeight="700"
        letterSpacing="5.5"
        fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
      >
        <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
          CAFE
        </textPath>
      </text>
      {/* Script Legato center wordmark */}
      <text
        x="60"
        y="74"
        textAnchor="middle"
        fill="#FFFDF9"
        fontSize="36"
        fontFamily="'Great Vibes', cursive"
      >
        Legato
      </text>
      {/* Delicate legato musical slur flourish */}
      <path
        d="M34 86C48 94 72 94 86 86"
        stroke="#C89648"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="60" cy="96" r="2" fill="#C89648" />
    </svg>
  );
};

export const BistroCheckerboard: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    className={`bistro-checkerboard ${className}`}
    aria-hidden="true"
  />
);

export const ShojiGridDivider: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    className={`w-full overflow-hidden border-y border-[#C89648]/35 bg-[#163226] ${className}`}
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 1200 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="block w-full h-7 sm:h-9"
      preserveAspectRatio="none"
    >
      {/* Backlit horizontal mullions */}
      <line x1="0" y1="22" x2="1200" y2="22" stroke="#C89648" strokeOpacity="0.45" strokeWidth="1" />
      {/* Even shoji vertical mullions */}
      {Array.from({ length: 16 }).map((_, i) => {
        const x = i * 80;
        return (
          <line
            key={x}
            x1={x}
            y1="0"
            x2={x}
            y2="44"
            stroke="#C89648"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
        );
      })}
      {/* Center accent diamond */}
      <path d="M600 6L616 22L600 38L584 22Z" fill="#163226" stroke="#C89648" strokeWidth="1.6" />
      <circle cx="600" cy="22" r="3" fill="#C89648" />
    </svg>
  </div>
);

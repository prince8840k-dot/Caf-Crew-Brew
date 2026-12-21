import React from 'react';

export const CoffeeBeanDoodle: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M46.5 12.2C56.8 20.5 56.2 38.2 44.8 49.4C33.4 60.6 16.5 60.1 9.6 50.8C2.7 41.5 7.4 23.6 19.6 13.8C31.8 4 38.7 5.9 46.5 12.2Z"
      fill="#FFF9EF"
      stroke="#1C1512"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15.8 48.2C24.5 41.2 26.8 34.4 31.8 27.6C36.8 20.8 40.6 17.5 44.5 13.4"
      stroke="#1C1512"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M27.5 34.5C29.8 33.8 31.8 32.1 33.2 29.8"
      stroke="#D95D24"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

export const SteamLinesDoodle: React.FC<{ className?: string }> = ({ className = 'w-12 h-14' }) => (
  <svg
    viewBox="0 0 60 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M16 64C10 54 22 45 16 33C10 21 20 13 18 5"
      stroke="#1C1512"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M32 67C26 55 39 46 31 32C25 22 36 12 34 4"
      stroke="#1C1512"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M47 61C42 52 52 44 46 33C41 24 50 17 48 11"
      stroke="#1C1512"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
  </svg>
);

export const SparkleDoodle: React.FC<{ className?: string; fill?: string }> = ({
  className = 'w-8 h-8',
  fill = '#1C1512',
}) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M24 2C25.2 15.8 32.2 22.8 46 24C32.2 25.2 25.2 32.2 24 46C22.8 32.2 15.8 25.2 2 24C15.8 22.8 22.8 15.8 24 2Z"
      fill={fill}
    />
  </svg>
);

export const InkArrowDoodle: React.FC<{ className?: string }> = ({ className = 'w-20 h-14' }) => (
  <svg
    viewBox="0 0 110 70"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M8 10C28 10 42 22 44 38C45 48 34 50 32 41C30 31 44 26 59 35C73 43 85 50 98 52"
      stroke="#1C1512"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M85 40L100 52L85 62"
      stroke="#1C1512"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const LatteSwirlDoodle: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M32 54C20 44 10 35 10 23C10 15.5 16 10 22.5 10C27 10 30.2 12.6 32 16C33.8 12.6 37 10 41.5 10C48 10 54 15.5 54 23C54 35 44 44 32 54Z"
      stroke="#1C1512"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M32 44C25 38 19 32 19 25C19 21 21.8 18.5 25 18.5C28 18.5 30.5 20.6 32 23.5C33.5 20.6 36 18.5 39 18.5C42.2 18.5 45 21 45 25C45 32 39 38 32 44Z"
      stroke="#D95D24"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const OrganicWave: React.FC<{
  fill: string;
  bg?: string;
  variant?: 'pour' | 'scallop' | 'gentle';
  className?: string;
}> = ({ fill, bg = 'transparent', variant = 'pour', className = '' }) => {
  if (variant === 'scallop') {
    return (
      <div
        className={`w-full overflow-hidden leading-none select-none ${className}`}
        style={{ backgroundColor: bg }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full h-[38px] sm:h-[52px] md:h-[68px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0 36C60 72 120 0 180 36C240 72 300 0 360 36C420 72 480 0 540 36C600 72 660 0 720 36C780 72 840 0 900 36C960 72 1020 0 1080 36C1140 72 1200 0 1260 36C1320 72 1380 0 1440 36V72H0V36Z"
            fill={fill}
          />
          <path
            d="M0 36C60 72 120 0 180 36C240 72 300 0 360 36C420 72 480 0 540 36C600 72 660 0 720 36C780 72 840 0 900 36C960 72 1020 0 1080 36C1140 72 1200 0 1260 36C1320 72 1380 0 1440 36"
            stroke="#1C1512"
            strokeWidth="2.5"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'gentle') {
    return (
      <div
        className={`w-full overflow-hidden leading-none select-none ${className}`}
        style={{ backgroundColor: bg }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full h-[36px] sm:h-[48px] md:h-[64px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0 44C180 6 360 72 540 38C720 4 900 66 1080 32C1220 6 1350 18 1440 38V72H0V44Z"
            fill={fill}
          />
          <path
            d="M0 44C180 6 360 72 540 38C720 4 900 66 1080 32C1220 6 1350 18 1440 38"
            stroke="#1C1512"
            strokeWidth="2.5"
          />
        </svg>
      </div>
    );
  }

  // Organic coffee-pour wave
  return (
    <div
      className={`w-full overflow-hidden leading-none select-none ${className}`}
      style={{ backgroundColor: bg }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full h-[40px] sm:h-[56px] md:h-[74px]"
        preserveAspectRatio="none"
      >
        <path
          d="M0 32C120 74 250 10 410 42C570 74 690 8 860 36C1030 64 1180 12 1320 40C1380 52 1416 48 1440 42V80H0V32Z"
          fill={fill}
        />
        <path
          d="M0 32C120 74 250 10 410 42C570 74 690 8 860 36C1030 64 1180 12 1320 40C1380 52 1416 48 1440 42"
          stroke="#1C1512"
          strokeWidth="2.5"
        />
      </svg>
    </div>
  );
};

/**
 * Artisanal editorial risograph-style illustration for the Tea & Coolers card.
 * Keeps full cohesive palette fidelity (#FFF9EF, #F7C12B, #D95D24, #1C1512, #FDE7A3).
 */
export const ArtisanalTeaIllustration: React.FC = () => (
  <svg
    viewBox="0 0 400 320"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full object-cover"
    role="img"
    aria-label="Illustrated glass of iced citrus tea and warm ceramic teapot"
  >
    <rect width="400" height="320" fill="#FDE7A3" />
    {/* Soft sunlight sun disc */}
    <circle cx="290" cy="86" r="56" fill="#F7C12B" stroke="#1C1512" strokeWidth="3" />
    {/* Stylized tabletop */}
    <rect x="0" y="236" width="400" height="84" fill="#FFF9EF" />
    <line x1="0" y1="236" x2="400" y2="236" stroke="#1C1512" strokeWidth="3" />

    {/* Tall iced tea glass */}
    <path
      d="M214 112H296L284 254H226L214 112Z"
      fill="#FFF9EF"
      stroke="#1C1512"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    {/* Amber brewed tea fill */}
    <path d="M220 144H290L281 248H229L220 144Z" fill="#D95D24" />
    {/* Ice cubes */}
    <rect
      x="234"
      y="156"
      width="26"
      height="26"
      rx="5"
      transform="rotate(-12 234 156)"
      fill="#FDE7A3"
      stroke="#1C1512"
      strokeWidth="2.5"
    />
    <rect
      x="252"
      y="188"
      width="25"
      height="25"
      rx="5"
      transform="rotate(14 252 188)"
      fill="#FFF9EF"
      stroke="#1C1512"
      strokeWidth="2.5"
    />
    {/* Citrus slice garnish */}
    <circle cx="292" cy="116" r="24" fill="#F7C12B" stroke="#1C1512" strokeWidth="3" />
    <circle cx="292" cy="116" r="17" fill="#FFF9EF" stroke="#1C1512" strokeWidth="2" />
    <path d="M292 99V133M275 116H309M280 104L304 128M304 104L280 128" stroke="#D95D24" strokeWidth="2" />
    {/* Straw */}
    <path
      d="M242 204L258 64"
      stroke="#1C1512"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path
      d="M242 204L258 64"
      stroke="#FFF9EF"
      strokeWidth="2"
      strokeLinecap="round"
      strokeDasharray="6 6"
    />

    {/* Warm ceramic teapot */}
    <ellipse cx="144" cy="248" rx="64" ry="12" fill="#1C1512" fillOpacity="0.12" />
    <path
      d="M90 184C90 156 112 140 144 140C176 140 198 156 198 184C198 220 176 244 144 244C112 244 90 220 90 184Z"
      fill="#F7C12B"
      stroke="#1C1512"
      strokeWidth="3.2"
    />
    {/* Lid */}
    <path
      d="M112 148C122 134 166 134 176 148"
      fill="#FFF9EF"
      stroke="#1C1512"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <circle cx="144" cy="130" r="8" fill="#D95D24" stroke="#1C1512" strokeWidth="3" />
    {/* Handle */}
    <path
      d="M92 168C64 168 62 212 96 218"
      stroke="#1C1512"
      strokeWidth="4"
      strokeLinecap="round"
    />
    {/* Spout */}
    <path
      d="M196 178C214 172 222 158 228 150"
      stroke="#1C1512"
      strokeWidth="12"
      strokeLinecap="round"
    />
    <path
      d="M196 178C214 172 222 158 228 150"
      stroke="#F7C12B"
      strokeWidth="5.5"
      strokeLinecap="round"
    />
    {/* Steam curls */}
    <path
      d="M134 114C126 102 142 94 134 80"
      stroke="#1C1512"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <path
      d="M156 112C150 100 164 90 156 76"
      stroke="#1C1512"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    {/* Leaf sprig on teapot */}
    <path
      d="M126 196C136 178 156 176 164 192C152 206 134 208 126 196Z"
      fill="#FFF9EF"
      stroke="#1C1512"
      strokeWidth="2.5"
    />
    {/* Sparkles */}
    <path
      d="M84 92C85 100 89 104 97 105C89 106 85 110 84 118C83 110 79 106 71 105C79 104 83 100 84 92Z"
      fill="#1C1512"
    />
    <path
      d="M342 154C342.8 160 345.5 162.8 351.5 163.5C345.5 164.2 342.8 167 342 173C341.2 167 338.5 164.2 332.5 163.5C338.5 162.8 341.2 160 342 154Z"
      fill="#D95D24"
    />
  </svg>
);

export const YellowSquiggleConnector: React.FC<{ className?: string }> = ({
  className = 'w-full h-16',
}) => (
  <svg
    viewBox="0 0 1100 90"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    preserveAspectRatio="none"
  >
    <path
      d="M20 50C120 8 220 88 340 44C460 0 580 86 720 42C860 -2 970 84 1080 38"
      stroke="#F7C12B"
      strokeWidth="6"
      strokeLinecap="round"
      strokeDasharray="14 14"
    />
  </svg>
);

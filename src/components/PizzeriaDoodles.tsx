import React from 'react';

export const PizzaSliceDoodle: React.FC<{
  className?: string;
  stroke?: string;
  fill?: string;
}> = ({ className = 'w-12 h-12', stroke = '#1A1512', fill = '#FFF8EE' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 18C24 10 40 10 52 18L32 56L12 18Z"
      fill={fill}
      stroke={stroke}
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path
      d="M12 18C24 10 40 10 52 18L47 25C38 19 26 19 17 25L12 18Z"
      fill="#F2B134"
      stroke={stroke}
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    <circle cx="27" cy="31" r="3.5" fill="#C83226" stroke={stroke} strokeWidth="2" />
    <circle cx="38" cy="34" r="3" fill="#2B5B3B" stroke={stroke} strokeWidth="2" />
    <circle cx="32" cy="43" r="3" fill="#C83226" stroke={stroke} strokeWidth="2" />
  </svg>
);

export const BasilLeafDoodle: React.FC<{
  className?: string;
  stroke?: string;
}> = ({ className = 'w-11 h-11', stroke = '#1A1512' }) => (
  <svg
    viewBox="0 0 56 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M10 44C12 20 26 10 46 10C46 30 34 44 10 44Z"
      fill="#2B5B3B"
      stroke={stroke}
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path
      d="M12 42L40 16M22 33C20 28 21 24 23 22M29 26C33 28 36 27 38 25"
      stroke="#FFF8EE"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

export const OvenSteamDoodle: React.FC<{
  className?: string;
  stroke?: string;
}> = ({ className = 'w-11 h-13', stroke = '#FFF8EE' }) => (
  <svg
    viewBox="0 0 56 68"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M15 62C9 52 21 43 15 31C9 20 19 12 17 5"
      stroke={stroke}
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M31 64C25 53 38 43 30 30C24 20 35 12 33 4"
      stroke={stroke}
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M46 58C41 50 51 42 45 31C40 22 49 15 47 10"
      stroke={stroke}
      strokeWidth="2.8"
      strokeLinecap="round"
    />
  </svg>
);

export const HeatSparkDoodle: React.FC<{
  className?: string;
  fill?: string;
}> = ({ className = 'w-8 h-8', fill = '#F2B134' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M24 2C25.5 16 32 22.5 46 24C32 25.5 25.5 32 24 46C22.5 32 16 25.5 2 24C16 22.5 22.5 16 24 2Z"
      fill={fill}
    />
  </svg>
);

export const InkArrowDoodle: React.FC<{ className?: string }> = ({
  className = 'w-20 h-14',
}) => (
  <svg
    viewBox="0 0 112 70"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M8 10C28 10 42 22 44 38C45 48 34 50 32 41C30 31 44 26 59 35C73 43 85 50 99 52"
      stroke="#C83226"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M86 40L101 52L86 62"
      stroke="#C83226"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CheddarSquiggleLine: React.FC<{ className?: string }> = ({
  className = 'w-full h-24',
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
      stroke="#F2B134"
      strokeWidth="6"
      strokeLinecap="round"
      strokeDasharray="14 14"
    />
  </svg>
);

export const PizzeriaCheckerboard: React.FC<{ className?: string }> = ({
  className = '',
}) => <div className={`pizzeria-checkerboard ${className}`} aria-hidden="true" />;

export const PizzaWaveDivider: React.FC<{
  fill: string;
  bg?: string;
  variant?: 'drip' | 'scallop' | 'gentle';
  className?: string;
}> = ({ fill, bg = 'transparent', variant = 'drip', className = '' }) => {
  if (variant === 'scallop') {
    return (
      <div
        className={`relative w-full overflow-hidden leading-none select-none -my-px ${className}`}
        style={{ backgroundColor: bg }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full h-[32px] sm:h-[48px] md:h-[64px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0 36C60 72 120 0 180 36C240 72 300 0 360 36C420 72 480 0 540 36C600 72 660 0 720 36C780 72 840 0 900 36C960 72 1020 0 1080 36C1140 72 1200 0 1260 36C1320 72 1380 0 1440 36V74H0V36Z"
            fill={fill}
          />
          <path
            d="M0 36C60 72 120 0 180 36C240 72 300 0 360 36C420 72 480 0 540 36C600 72 660 0 720 36C780 72 840 0 900 36C960 72 1020 0 1080 36C1140 72 1200 0 1260 36C1320 72 1380 0 1440 36"
            stroke="#1A1512"
            strokeWidth="2.5"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'gentle') {
    return (
      <div
        className={`relative w-full overflow-hidden leading-none select-none -my-px ${className}`}
        style={{ backgroundColor: bg }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full h-[30px] sm:h-[46px] md:h-[60px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0 44C180 6 360 72 540 38C720 4 900 66 1080 32C1220 6 1350 18 1440 38V74H0V44Z"
            fill={fill}
          />
          <path
            d="M0 44C180 6 360 72 540 38C720 4 900 66 1080 32C1220 6 1350 18 1440 38"
            stroke="#1A1512"
            strokeWidth="2.5"
          />
        </svg>
      </div>
    );
  }

  // Melted-cheese drip transition
  return (
    <div
      className={`relative w-full overflow-hidden leading-none select-none -my-px ${className}`}
      style={{ backgroundColor: bg }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full h-[36px] sm:h-[52px] md:h-[70px]"
        preserveAspectRatio="none"
      >
        <path
          d="M0 24C60 24 84 68 124 68C164 68 176 28 242 28C308 28 320 52 360 52C400 52 418 18 498 18C578 18 594 74 648 74C702 74 714 26 792 26C870 26 882 62 930 62C978 62 996 20 1074 20C1152 20 1166 72 1214 72C1262 72 1278 24 1348 24C1394 24 1418 36 1440 38V86H0V24Z"
          fill={fill}
        />
        <path
          d="M0 24C60 24 84 68 124 68C164 68 176 28 242 28C308 28 320 52 360 52C400 52 418 18 498 18C578 18 594 74 648 74C702 74 714 26 792 26C870 26 882 62 930 62C978 62 996 20 1074 20C1152 20 1166 72 1214 72C1262 72 1278 24 1348 24C1394 24 1418 36 1440 38"
          stroke="#1A1512"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

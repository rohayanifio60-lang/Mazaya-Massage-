interface MazayaLogoProps {
  className?: string;
  size?: number;
}

/**
 * Refined MZY monogram emblem in Forest Jade and brushed champagne brass.
 * Spaced for crisp readability from 16px favicon to 48px footer mark.
 */
export function MazayaLogo({ className = '', size = 34 }: MazayaLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Rounded sanctuary frame */}
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="12"
        className="fill-[#1F4E43] dark:fill-[#1A2D27] stroke-[#1F4E43] dark:stroke-[#4CA68E]/60"
        strokeWidth="1.5"
      />
      {/* Hairline inner accent border */}
      <rect
        x="5.5"
        y="5.5"
        width="37"
        height="37"
        rx="8.5"
        className="stroke-white/18 dark:stroke-[#C9A86A]/25"
        strokeWidth="1"
      />
      {/* Clean geometric M */}
      <path
        d="M9.5 30.5V17.5L14.5 24.5L19.5 17.5V30.5"
        stroke="#F6F7F5"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Distinct focal Z in champagne brass */}
      <path
        d="M22.5 17.5H29.5L22.5 30.5H29.5"
        className="stroke-[#E3C68A] dark:stroke-[#D9B978]"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Clean balanced Y */}
      <path
        d="M32 17.5L35.5 24L39 17.5M35.5 24V30.5"
        stroke="#F6F7F5"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Subtle botanical underline accent */}
      <path
        d="M15 35.5H33"
        className="stroke-[#E3C68A]/70 dark:stroke-[#D9B978]/70"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

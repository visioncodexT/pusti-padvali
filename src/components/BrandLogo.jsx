import { siteConfig } from '../data/siteConfig';

export function BrandLogo({ variant = 'default', className = '' }) {
  const isLight = variant === 'light';

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 min-w-0 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        className="w-10 h-10 sm:w-11 sm:h-11 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer Rajasthani Haveli Arch */}
        <path
          d="M7 43V22C7 12.611 14.611 5 24 5C33.389 5 41 12.611 41 22V43H7Z"
          fill="#5C1B1E"
          stroke="#B8903D"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Inner Double-Line Gold Border */}
        <path
          d="M10.5 39.5V22C10.5 14.544 16.544 8.5 24 8.5C31.456 8.5 37.5 14.544 37.5 22V39.5H10.5Z"
          stroke="#B8903D"
          strokeWidth="0.75"
          strokeOpacity="0.85"
          strokeLinejoin="round"
        />

        {/* Stylized Lotus Petal */}
        <path
          d="M24 13C27.5 16.5 28 20.5 24 23.5C20 20.5 20.5 16.5 24 13Z"
          stroke="#B8903D"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Three Vertical Tanpura Strings / Sound Waves */}
        <line
          x1="19.5"
          y1="27.5"
          x2="19.5"
          y2="35"
          stroke="#B8903D"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="24"
          y1="26"
          x2="24"
          y2="36"
          stroke="#B8903D"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="28.5"
          y1="27.5"
          x2="28.5"
          y2="35"
          stroke="#B8903D"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col min-w-0">
        <span
          className={`font-serif text-lg sm:text-xl font-semibold tracking-tight leading-none truncate ${
            isLight ? 'text-parchment' : 'text-maroon'
          }`}
        >
          {siteConfig.siteName}
        </span>
        <span className="text-[9.5px] sm:text-[10px] tracking-[0.22em] text-gold font-medium uppercase mt-1 leading-none truncate">
          {siteConfig.artistName}
        </span>
      </span>
    </span>
  );
}

export default BrandLogo;

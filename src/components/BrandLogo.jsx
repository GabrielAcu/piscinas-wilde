export function BrandLogo({ size = 44, showText = true, light = false }) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-sm"
        aria-label="Logo Piscinas Wilde PW"
      >
        <defs>
          <linearGradient id="pwBg" x1="12" y1="10" x2="88" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#165299" />
            <stop offset="100%" stopColor="#0B2447" />
          </linearGradient>
          <linearGradient id="pwRing" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="47" fill="url(#pwBg)" stroke="url(#pwRing)" strokeWidth="4.5" />
        <text
          x="50"
          y="55"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="700"
          fontSize="34"
          letterSpacing="1"
        >
          PW
        </text>
        <path
          d="M18 67C28 60 39 60 49 66C59 72 71 72 82 65"
          stroke="#38BDF8"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M23 76C32 70 42 70 51 75C60 80 70 80 78 74"
          stroke="#BAE6FD"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>

      {showText && (
        <div className="leading-none">
          <div
            className={`font-display font-extrabold tracking-tight text-lg ${
              light ? 'text-white' : 'text-brand-navy'
            }`}
          >
            PISCINAS <span className={light ? 'text-sky-300' : 'text-brand-ocean'}>WILDE</span>
          </div>
          <div
            className={`text-[11px] font-medium tracking-wide mt-0.5 ${
              light ? 'text-sky-100/80' : 'text-slate-500'
            }`}
          >
            Tu piscina, nuestro compromiso
          </div>
        </div>
      )}
    </div>
  );
}

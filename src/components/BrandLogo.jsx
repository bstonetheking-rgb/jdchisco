export function BrandLogo({ theme = 'light' }) {
  const primaryColor = theme === 'dark' ? '#FFFFFF' : '#101110';
  const accentColor = theme === 'dark' ? '#3B82F6' : '#2563EB';

  return (
    <a
      href="#home"
      className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 group focus-visible:outline-none"
      aria-label="JDCHISCO Auto Workshop Home"
    >
      <svg
        width="38"
        height="26"
        viewBox="0 0 38 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
      >
        {/* Geometric J */}
        <path
          d="M4 3H16L13.5 18.2C13.05 21.1 10.6 23 7.6 23H1.5L2.4 18.2H7.1C8.2 18.2 9.05 17.45 9.25 16.3L10.7 7.6H3.2L4 3Z"
          fill={accentColor}
        />
        {/* Interlocking Geometric D */}
        <path
          d="M19.2 3H28.8C33.8 3 36.7 6.3 35.8 11.7L35.2 14.9C34.3 20.1 30.3 23 25.1 23H15.8L19.2 3ZM22.9 7.6L21.1 18.4H25.2C27.9 18.4 29.9 16.8 30.4 14.1L30.9 11.4C31.3 8.9 30.0 7.6 27.3 7.6H22.9Z"
          fill={primaryColor}
        />
      </svg>
      <span
        className={`font-display text-xl sm:text-[22px] font-extrabold tracking-[0.04em] uppercase leading-none ${
          theme === 'dark' ? 'text-white' : 'text-[#101110]'
        }`}
      >
        JDCHISCO <span className="font-semibold">AUTO WORKSHOP</span>
      </span>
    </a>
  );
}

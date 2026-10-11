type LogoProps = {
  className?: string;
  withWordmark?: boolean;
};

const Logo = ({ className = '', withWordmark = false }: LogoProps) => {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 flex-shrink-0"
        aria-hidden
      >
        <rect x="1" y="1" width="38" height="38" rx="11" className="fill-teal-soft" />
        <path
          d="M10.5 28.5L16 11.5L21.5 28.5"
          className="stroke-ink"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.2 21.5H18.8"
          className="stroke-ink"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M24 11.5V28.5"
          className="stroke-teal"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M24 20L30.5 11.5M24 20L30.5 28.5"
          className="stroke-teal"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {withWordmark && (
        <span className="font-display text-[0.95rem] font-semibold tracking-tight text-ink leading-none">
          Anushka
          <span className="text-teal">.</span>
        </span>
      )}
      <span className="sr-only">Anushka Kamalja — Home</span>
    </span>
  );
};

export default Logo;

import { useId } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type TransitionMovementsLogoProps = {
  variant?: "badge" | "mark" | "lockup";
  tone?: "accent" | "deep" | "light";
  className?: string;
};

type GeometryPalette = {
  primaryStart: string;
  primaryEnd: string;
  accentStart: string;
  accentEnd: string;
  ruleStart: string;
  ruleEnd: string;
  diamond: string;
};

const PALETTES: Record<"light" | "deep" | "accent", GeometryPalette> = {
  light: {
    primaryStart: "#0b2559",
    primaryEnd: "#1d4ed8",
    accentStart: "#1e40af",
    accentEnd: "#3b82f6",
    ruleStart: "#1d4ed8",
    ruleEnd: "#2563eb",
    diamond: "#2563eb",
  },
  deep: {
    primaryStart: "#dbeafe",
    primaryEnd: "#60a5fa",
    accentStart: "#60a5fa",
    accentEnd: "#3b82f6",
    ruleStart: "#93c5fd",
    ruleEnd: "#60a5fa",
    diamond: "#93c5fd",
  },
  accent: {
    primaryStart: "#0f2557",
    primaryEnd: "#1e3a8a",
    accentStart: "#1d4ed8",
    accentEnd: "#2563eb",
    ruleStart: "#0f2557",
    ruleEnd: "#1d4ed8",
    diamond: "#1d4ed8",
  },
};

const TMGeometry = ({ palette }: { palette: GeometryPalette }) => {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const primaryId = `tm-primary-${uid}`;
  const accentId = `tm-accent-${uid}`;
  const ruleId = `tm-rule-${uid}`;

  return (
    <svg
      viewBox="0 0 120 96"
      fill="none"
      aria-hidden="true"
      className="h-full w-full overflow-visible"
    >
      <defs>
        <linearGradient id={primaryId} x1="10" y1="16" x2="83" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.primaryStart} />
          <stop offset="100%" stopColor={palette.primaryEnd} />
        </linearGradient>
        <linearGradient id={accentId} x1="83" y1="16" x2="110" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.accentEnd} />
          <stop offset="100%" stopColor={palette.accentStart} />
        </linearGradient>
        <linearGradient id={ruleId} x1="10" y1="84" x2="104" y2="84" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.ruleStart} stopOpacity="0.18" />
          <stop offset="55%" stopColor={palette.ruleStart} stopOpacity="0.6" />
          <stop offset="100%" stopColor={palette.ruleEnd} stopOpacity="1" />
        </linearGradient>
      </defs>

      {/* Sculpted T with forward-angled architectural crossbar terminal */}
      <path
        d="M10 16H51L46 24.5H34.5V76H26V24.5H10V16Z"
        fill={`url(#${primaryId})`}
      />

      {/* Faceted M — left descending fold */}
      <path
        d="M56 76V16H64.5L83 47V63.5L64.5 32.5V76H56Z"
        fill={`url(#${primaryId})`}
      />

      {/* Faceted M — right ascending fold for two-tone kinetic depth */}
      <path
        d="M83 47L101.5 16H110V76H101.5V32.5L83 63.5V47Z"
        fill={`url(#${accentId})`}
      />

      {/* Suspended diamond crest pin inside the M apex */}
      <path
        d="M83 18L87.5 22.5L83 27L78.5 22.5Z"
        fill={palette.diamond}
      />

      {/* Precision tapered transition baseline and diamond terminal */}
      <line
        x1="10"
        y1="84"
        x2="101"
        y2="84"
        stroke={`url(#${ruleId})`}
        strokeWidth="1.75"
      />
      <path
        d="M103 84L106.5 80.5L110 84L106.5 87.5Z"
        fill={palette.diamond}
      />
    </svg>
  );
};

const TransitionMovementsLogo = ({
  variant = "mark",
  tone = "deep",
  className,
}: TransitionMovementsLogoProps) => {
  const palette = PALETTES[tone];

  if (variant === "badge") {
    return (
      <div
        className={cn(
          "relative flex aspect-square w-[min(80vw,19.25rem)] flex-col items-center justify-center overflow-hidden border border-[#1d4ed8]/25 bg-white/[0.97] px-[1.75rem] py-[1.75rem] shadow-[0_32px_90px_rgba(11,37,89,0.34),0_6px_20px_rgba(11,37,89,0.14)] backdrop-blur-md sm:w-[20.75rem] sm:px-[2.25rem] sm:py-[2rem]",
          className,
        )}
      >
        {/* Subtle alabaster-to-ice architectural sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(219,234,254,0.52)_0%,rgba(255,255,255,0.96)_58%,rgba(239,246,255,0.65)_100%)]"
        />

        {/* Delicate inset double hairline frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[0.65rem] border border-[#1d4ed8]/18"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[0.9rem] border border-[#2563eb]/10"
        />

        {/* Top & bottom centered micro diamond accents on inner frame */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[0.65rem] size-[0.3rem] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#1d4ed8]/70"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[0.65rem] left-1/2 size-[0.3rem] -translate-x-1/2 translate-y-1/2 rotate-45 bg-[#1d4ed8]/70"
        />

        {/* Fine corner precision ticks */}
        <span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-[1.1rem] w-[1.1rem] border-l-[1.5px] border-t-[1.5px] border-[#0f2e78]" />
        <span aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-[1.1rem] w-[1.1rem] border-r-[1.5px] border-t-[1.5px] border-[#0f2e78]" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-[1.1rem] w-[1.1rem] border-b-[1.5px] border-l-[1.5px] border-[#0f2e78]" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-[1.1rem] w-[1.1rem] border-b-[1.5px] border-r-[1.5px] border-[#0f2e78]" />

        <div className="relative z-[1] flex h-[6.5rem] w-[8.5rem] items-center justify-center sm:h-[7.25rem] sm:w-[9.25rem]">
          <TMGeometry palette={PALETTES.light} />
        </div>

        {/* Hairline gradient separator */}
        <div
          aria-hidden="true"
          className="relative z-[1] my-[1rem] h-px w-[8.75rem] bg-gradient-to-r from-transparent via-[#1d4ed8]/45 to-transparent sm:w-[9.75rem]"
        />

        <div className="relative z-[1] flex flex-col items-center gap-[0.35rem] text-center">
          <p className="font-[family-name:'Cinzel',Georgia,serif] text-[length:0.9375rem] font-semibold uppercase leading-none tracking-[0.26em] text-[#0f2e78] pl-[0.26em] sm:text-[1.0625rem]">
            Transition
          </p>
          <p className="font-[family-name:var(--font-label)] text-[length:0.625rem] font-medium uppercase leading-none tracking-[0.42em] text-[#2563eb] pl-[0.42em] sm:text-[0.6875rem]">
            Movements
          </p>
        </div>
      </div>
    );
  }

  const boxClass =
    tone === "accent"
      ? "bg-accent border-[#1e3a8a]/30"
      : tone === "light"
        ? "bg-white border-[#1d4ed8]/25 shadow-[0_2px_10px_rgba(11,37,89,0.07)]"
        : "bg-[#1a1a1a]/90 border-[#60a5fa]/35 shadow-[0_8px_24px_rgba(0,0,0,0.3)]";

  const cornerTickClass =
    tone === "accent"
      ? "border-[#0f2557]/80"
      : tone === "light"
        ? "border-[#0f2e78]"
        : "border-[#93c5fd]";

  const titleTextClass =
    tone === "accent"
      ? "text-[#0f2557]"
      : tone === "light"
        ? "text-[#0f2e78]"
        : "text-[#dbeafe]";

  const subtitleTextClass =
    tone === "accent"
      ? "text-[#1d4ed8]"
      : tone === "light"
        ? "text-[#2563eb]"
        : "text-[#93c5fd]";

  const dividerClass =
    tone === "accent"
      ? "bg-[#0f2557]/25"
      : tone === "light"
        ? "bg-[#1d4ed8]/25"
        : "bg-[#60a5fa]/30";

  if (variant === "mark") {
    return (
      <div
        className={cn(
          "relative flex size-[2.5rem] shrink-0 items-center justify-center border p-[0.3rem]",
          boxClass,
          className,
        )}
      >
        <span aria-hidden="true" className={cn("pointer-events-none absolute -left-[1px] -top-[1px] h-[0.42rem] w-[0.42rem] border-l border-t", cornerTickClass)} />
        <span aria-hidden="true" className={cn("pointer-events-none absolute -right-[1px] -top-[1px] h-[0.42rem] w-[0.42rem] border-r border-t", cornerTickClass)} />
        <span aria-hidden="true" className={cn("pointer-events-none absolute -bottom-[1px] -left-[1px] h-[0.42rem] w-[0.42rem] border-b border-l", cornerTickClass)} />
        <span aria-hidden="true" className={cn("pointer-events-none absolute -bottom-[1px] -right-[1px] h-[0.42rem] w-[0.42rem] border-b border-r", cornerTickClass)} />
        <TMGeometry palette={palette} />
      </div>
    );
  }

  return (
    <div className={cn("flex min-w-0 items-center gap-[0.75rem]", className)}>
      <div
        className={cn(
          "relative flex size-[2.35rem] shrink-0 items-center justify-center border p-[0.22rem]",
          boxClass,
        )}
      >
        <span aria-hidden="true" className={cn("pointer-events-none absolute -left-[1px] -top-[1px] h-[0.35rem] w-[0.35rem] border-l border-t", cornerTickClass)} />
        <span aria-hidden="true" className={cn("pointer-events-none absolute -right-[1px] -top-[1px] h-[0.35rem] w-[0.35rem] border-r border-t", cornerTickClass)} />
        <span aria-hidden="true" className={cn("pointer-events-none absolute -bottom-[1px] -left-[1px] h-[0.35rem] w-[0.35rem] border-b border-l", cornerTickClass)} />
        <span aria-hidden="true" className={cn("pointer-events-none absolute -bottom-[1px] -right-[1px] h-[0.35rem] w-[0.35rem] border-b border-r", cornerTickClass)} />
        <TMGeometry palette={palette} />
      </div>

      <span aria-hidden="true" className={cn("h-[1.75rem] w-px shrink-0", dividerClass)} />

      <div className="flex min-w-0 flex-col leading-none">
        <p
          className={cn(
            "whitespace-nowrap font-[family-name:'Cinzel',Georgia,serif] text-[length:0.8125rem] font-semibold uppercase tracking-[0.2em]",
            titleTextClass,
          )}
        >
          Transition
        </p>
        <p
          className={cn(
            "mt-[0.24rem] whitespace-nowrap font-[family-name:var(--font-label)] text-[length:0.625rem] font-medium uppercase tracking-[0.34em]",
            subtitleTextClass,
          )}
        >
          Movements
        </p>
      </div>
    </div>
  );
};

export default TransitionMovementsLogo;

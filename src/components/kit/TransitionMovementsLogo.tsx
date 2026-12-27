import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type TransitionMovementsLogoProps = {
  variant?: "badge" | "mark" | "lockup";
  tone?: "accent" | "deep" | "light";
  className?: string;
};

const TMGeometry = ({ stroke, fill }: { stroke: string; fill: string }) => (
  <svg
    viewBox="0 0 120 84"
    fill="none"
    aria-hidden="true"
    className="h-full w-full"
  >
    {/* T crossbar with subtle angled architectural terminal */}
    <path
      d="M10 11H48L44 19H33V65H24V19H10V11Z"
      fill={fill}
    />
    {/* M stepped forward in motion with clean architectural separation from T */}
    <path
      d="M56 65V11H65L83 43L101 11H110V65H101V29L86.5 55H79.5L65 29V65H56Z"
      fill={fill}
    />
    {/* Transition vector baseline */}
    <line
      x1="10"
      y1="71"
      x2="110"
      y2="71"
      stroke={stroke}
      strokeWidth="2"
      strokeOpacity="0.85"
    />
    <path
      d="M103 67.5L110 71L103 74.5"
      stroke={stroke}
      strokeWidth="2"
      strokeLinecap="square"
      strokeOpacity="0.95"
    />
  </svg>
);

const TransitionMovementsLogo = ({
  variant = "mark",
  tone = "deep",
  className,
}: TransitionMovementsLogoProps) => {
  if (variant === "badge") {
    return (
      <div
        className={cn(
          "relative flex aspect-square w-[min(78vw,18rem)] flex-col items-center justify-center border border-[#1d4ed8]/45 bg-white/95 p-[1.5rem] shadow-[0_24px_80px_rgba(0,0,0,0.3)] backdrop-blur-sm sm:w-[19rem] sm:p-[2rem]",
          className,
        )}
      >
        {/* Outer architectural frame inset */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[0.6rem] border border-[#2563eb]/25"
        />
        {/* Corner precision ticks */}
        <span aria-hidden="true" className="absolute -left-[1px] -top-[1px] h-[0.75rem] w-[0.75rem] border-l-2 border-t-2 border-[#1d4ed8]" />
        <span aria-hidden="true" className="absolute -right-[1px] -top-[1px] h-[0.75rem] w-[0.75rem] border-r-2 border-t-2 border-[#1d4ed8]" />
        <span aria-hidden="true" className="absolute -bottom-[1px] -left-[1px] h-[0.75rem] w-[0.75rem] border-b-2 border-l-2 border-[#1d4ed8]" />
        <span aria-hidden="true" className="absolute -bottom-[1px] -right-[1px] h-[0.75rem] w-[0.75rem] border-b-2 border-r-2 border-[#1d4ed8]" />

        <div className="relative z-[1] flex h-[6.25rem] w-[9rem] items-center justify-center sm:h-[6.75rem] sm:w-[9.75rem]">
          <TMGeometry stroke="#2563eb" fill="#1d4ed8" />
        </div>

        <div className="relative z-[1] mt-[1rem] flex flex-col items-center gap-[0.25rem] text-center">
          <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-small)] font-medium uppercase leading-none tracking-[0.22em] text-[#1d4ed8]">
            Transition
          </p>
          <p className="font-[family-name:var(--font-label)] text-[length:0.6875rem] uppercase leading-none tracking-[0.32em] text-[#2563eb]">
            Movements
          </p>
        </div>
      </div>
    );
  }

  const boxClass =
    tone === "accent"
      ? "bg-accent text-accent-foreground border-[#1e3a8a]/30"
      : tone === "light"
        ? "bg-background text-[#1d4ed8] border-[#1d4ed8]/35"
        : "bg-deep text-[#60a5fa] border-[#3b82f6]/55";

  const iconFill =
    tone === "accent" ? "#1e3a8a" : tone === "light" ? "#1d4ed8" : "#60a5fa";
  const iconStroke =
    tone === "accent" ? "#1d4ed8" : tone === "light" ? "#2563eb" : "#3b82f6";

  const titleTextClass =
    tone === "accent"
      ? "text-[#1e3a8a]"
      : tone === "light"
        ? "text-[#1d4ed8]"
        : "text-[#60a5fa]";
  const subtitleTextClass =
    tone === "accent"
      ? "text-[#1d4ed8]"
      : tone === "light"
        ? "text-[#2563eb]"
        : "text-[#93c5fd]";

  if (variant === "mark") {
    return (
      <div
        className={cn(
          "relative flex size-[2.25rem] shrink-0 items-center justify-center border p-[0.3rem]",
          boxClass,
          className,
        )}
      >
        <TMGeometry stroke={iconStroke} fill={iconFill} />
      </div>
    );
  }

  return (
    <div className={cn("flex min-w-0 items-center gap-[0.75rem]", className)}>
      <div
        className={cn(
          "relative flex size-[2.1rem] shrink-0 items-center justify-center border p-[0.25rem]",
          boxClass,
        )}
      >
        <TMGeometry stroke={iconStroke} fill={iconFill} />
      </div>
      <div className="flex min-w-0 flex-col leading-none">
        <p
          className={cn(
            "whitespace-nowrap font-[family-name:var(--font-heading)] text-[length:0.75rem] font-medium uppercase tracking-[0.12em]",
            titleTextClass,
          )}
        >
          Transition
        </p>
        <p
          className={cn(
            "mt-[0.2rem] whitespace-nowrap font-[family-name:var(--font-label)] text-[length:0.625rem] uppercase tracking-[0.24em]",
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

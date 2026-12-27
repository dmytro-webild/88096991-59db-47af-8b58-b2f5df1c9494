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
          "relative flex aspect-square w-[min(78vw,18rem)] flex-col items-center justify-center border border-[#e08242]/60 bg-deep/90 p-[1.5rem] shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:w-[19rem] sm:p-[2rem]",
          className,
        )}
      >
        {/* Outer architectural frame inset */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[0.6rem] border border-[#e89a56]/30"
        />
        {/* Corner precision ticks */}
        <span aria-hidden="true" className="absolute -left-[1px] -top-[1px] h-[0.75rem] w-[0.75rem] border-l-2 border-t-2 border-[#e08242]" />
        <span aria-hidden="true" className="absolute -right-[1px] -top-[1px] h-[0.75rem] w-[0.75rem] border-r-2 border-t-2 border-[#e08242]" />
        <span aria-hidden="true" className="absolute -bottom-[1px] -left-[1px] h-[0.75rem] w-[0.75rem] border-b-2 border-l-2 border-[#e08242]" />
        <span aria-hidden="true" className="absolute -bottom-[1px] -right-[1px] h-[0.75rem] w-[0.75rem] border-b-2 border-r-2 border-[#e08242]" />

        <div className="relative z-[1] flex h-[6.25rem] w-[9rem] items-center justify-center sm:h-[6.75rem] sm:w-[9.75rem]">
          <TMGeometry stroke="#d97736" fill="#e89a56" />
        </div>

        <div className="relative z-[1] mt-[1rem] flex flex-col items-center gap-[0.25rem] text-center">
          <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-small)] font-medium uppercase leading-none tracking-[0.22em] text-[#f9ead8]">
            Transition
          </p>
          <p className="font-[family-name:var(--font-label)] text-[length:0.6875rem] uppercase leading-none tracking-[0.32em] text-[#e89a56]">
            Movements
          </p>
        </div>
      </div>
    );
  }

  const boxClass =
    tone === "accent"
      ? "bg-accent text-accent-foreground border-[#8f4419]/30"
      : tone === "light"
        ? "bg-background text-foreground border-[#b55a24]/35"
        : "bg-deep text-[#e89a56] border-[#e08242]/55";

  const iconFill =
    tone === "accent" ? "#8f4419" : tone === "light" ? "#b55a24" : "#e89a56";
  const iconStroke =
    tone === "accent" ? "#6b3211" : tone === "light" ? "#8f4419" : "#d97736";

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
        <p className="whitespace-nowrap font-[family-name:var(--font-heading)] text-[length:0.75rem] font-medium uppercase tracking-[0.12em] text-current">
          Transition
        </p>
        <p className="mt-[0.2rem] whitespace-nowrap font-[family-name:var(--font-label)] text-[length:0.625rem] uppercase tracking-[0.24em] text-[color:color-mix(in_srgb,#c25b1f_65%,currentColor)]">
          Movements
        </p>
      </div>
    </div>
  );
};

export default TransitionMovementsLogo;

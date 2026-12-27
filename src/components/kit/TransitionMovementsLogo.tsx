import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type TransitionMovementsLogoProps = {
  variant?: "badge" | "mark" | "lockup";
  tone?: "accent" | "deep" | "light";
  className?: string;
};

const TONE_COLORS: Record<"light" | "deep" | "accent", string> = {
  light: "#163a8a",
  deep: "#93c5fd",
  accent: "#163a8a",
};

const TMGeometry = ({ color }: { color: string }) => (
  <svg
    viewBox="0 0 100 64"
    fill="none"
    aria-hidden="true"
    className="h-full w-full"
  >
    <path d="M10 12H44V19H30.5V52H23.5V19H10V12Z" fill={color} />
    <path
      d="M50 52V12H57.5L70 32.5L82.5 12H90V52H83V24.6L70 46L57 24.6V52H50Z"
      fill={color}
    />
  </svg>
);

const TransitionMovementsLogo = ({
  variant = "mark",
  tone = "deep",
  className,
}: TransitionMovementsLogoProps) => {
  const color = TONE_COLORS[tone];

  if (variant === "badge") {
    return (
      <div
        className={cn(
          "flex aspect-square w-[min(78vw,18rem)] flex-col items-center justify-center bg-white px-[2rem] py-[2rem] shadow-[0_12px_40px_rgba(0,0,0,0.12)] sm:w-[19.5rem]",
          className,
        )}
      >
        <div className="flex h-[5.25rem] w-[8.25rem] items-center justify-center sm:h-[5.75rem] sm:w-[9rem]">
          <TMGeometry color={TONE_COLORS.light} />
        </div>

        <span
          aria-hidden="true"
          className="my-[1.25rem] h-px w-[2.5rem] bg-[#163a8a]/25"
        />

        <div className="flex flex-col items-center gap-[0.4rem] text-center">
          <p className="pl-[0.22em] font-[family-name:var(--font-heading)] text-[length:0.9375rem] font-medium uppercase leading-none tracking-[0.22em] text-[#163a8a] sm:text-[1rem]">
            Transition
          </p>
          <p className="pl-[0.3em] font-[family-name:var(--font-label)] text-[length:0.625rem] font-normal uppercase leading-none tracking-[0.3em] text-[#2563eb] sm:text-[0.6875rem]">
            Movements
          </p>
        </div>
      </div>
    );
  }

  const markBoxClass =
    tone === "accent"
      ? "bg-accent border-[#163a8a]/20"
      : tone === "light"
        ? "bg-white border-[#163a8a]/15"
        : "border-[#93c5fd]/25";

  const titleTextClass =
    tone === "accent"
      ? "text-[#163a8a]"
      : tone === "light"
        ? "text-[#163a8a]"
        : "text-[#93c5fd]";

  const subtitleTextClass =
    tone === "accent"
      ? "text-[#1d4ed8]"
      : tone === "light"
        ? "text-[#2563eb]"
        : "text-[#bfdbfe]";

  const dividerClass =
    tone === "accent"
      ? "bg-[#163a8a]/20"
      : tone === "light"
        ? "bg-[#163a8a]/20"
        : "bg-[#93c5fd]/25";

  if (variant === "mark") {
    return (
      <div
        className={cn(
          "flex size-[2.5rem] shrink-0 items-center justify-center border p-[0.35rem]",
          markBoxClass,
          className,
        )}
      >
        <TMGeometry color={color} />
      </div>
    );
  }

  return (
    <div className={cn("flex min-w-0 items-center gap-[0.75rem]", className)}>
      <div className="flex h-[1.75rem] w-[2.75rem] shrink-0 items-center justify-center">
        <TMGeometry color={color} />
      </div>

      <span aria-hidden="true" className={cn("h-[1.5rem] w-px shrink-0", dividerClass)} />

      <div className="flex min-w-0 flex-col leading-none">
        <p
          className={cn(
            "whitespace-nowrap font-[family-name:var(--font-heading)] text-[length:0.75rem] font-medium uppercase tracking-[0.18em]",
            titleTextClass,
          )}
        >
          Transition
        </p>
        <p
          className={cn(
            "mt-[0.25rem] whitespace-nowrap font-[family-name:var(--font-label)] text-[length:0.625rem] font-normal uppercase tracking-[0.24em]",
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

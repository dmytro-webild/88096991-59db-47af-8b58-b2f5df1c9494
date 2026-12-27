import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Media from "@/components/kit/Media";
import TransitionMovementsLogo from "@/components/kit/TransitionMovementsLogo";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";

type HeroBrandShowcaseProps = {
  welcomeTitle?: string;
  pillars?: string[];
  primaryButton?: { text: string; href: string };
  imageSrc?: string;
  imageAlt?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const EASE_OUT = [0.19, 1, 0.22, 1] as const;
const EASE_WIPE = [0.65, 0, 0.35, 1] as const;

const LINES = [
  { left: "0%", className: "hidden lg:block" },
  { left: "25%", className: "" },
  { left: "50%", className: "" },
  { left: "75%", className: "" },
];

const HeroBrandShowcase = ({
  welcomeTitle = "Welcome to Transition Movements",
  pillars = ["Management", "Investment", "Acquisition", "Development"],
  primaryButton = { text: "Send Inquiry", href: "#contact" },
  imageSrc = "https://img.b2bpic.net/free-photo/low-angle-shot-grey-concrete-building-representing-modern-architecture_181624-4719.jpg",
  imageAlt = "Low angle shot of a grey concrete building representing modern architecture",
  introDelay = 0,
  ariaLabel = "Hero section",
  className = "",
}: HeroBrandShowcaseProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = !!useReducedMotion();
  const live = !reduce;
  const drawLines = live && introDelay < 0.5;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", live ? "16%" : "0%"]);
  const badgeY = useTransform(scrollYProgress, [0, 1], ["0rem", live ? "2.5rem" : "0rem"]);

  return (
    <section aria-label={ariaLabel} data-scene className={`relative bg-deep text-white ${className}`}>
      {/* Full-bleed architectural hero band with centered framed TM logo badge */}
      <div ref={ref} className="relative flex min-h-[76svh] items-center justify-center overflow-hidden bg-deep pt-[4.5rem] lg:min-h-[82svh]">
        <motion.div
          style={{ y: photoY }}
          className="absolute inset-x-0 -top-[10%] h-[120%] will-change-transform"
        >
          <Media
            src={imageSrc}
            alt={imageAlt}
            loading="eager"
            decoding="async"
            className="size-full object-cover grayscale contrast-[1.08]"
          />
        </motion.div>

        <div aria-hidden="true" className="absolute inset-0 bg-black/30" />

        {/* Architectural 4-column hairline grid */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-[2] w-full -translate-x-1/2 lg:w-[var(--container)]">
          {LINES.map((line, i) => (
            <motion.div
              key={line.left}
              initial={drawLines ? { transform: "scaleY(0)" } : false}
              animate={{ transform: "scaleY(1)" }}
              transition={{ duration: 0.9, ease: EASE_WIPE, delay: 0.1 + i * 0.06 }}
              style={{ left: line.left }}
              className={`absolute inset-y-0 w-px origin-top bg-white/25 ${line.className}`}
            />
          ))}
          <motion.div
            initial={drawLines ? { transform: "scaleY(0)" } : false}
            animate={{ transform: "scaleY(1)" }}
            transition={{ duration: 0.9, ease: EASE_WIPE, delay: 0.34 }}
            className="absolute inset-y-0 right-0 hidden w-px origin-top bg-white/25 lg:block"
          />
        </div>

        {/* Centered Transition Movements square monogram emblem */}
        <motion.div
          style={{ y: badgeY }}
          className="relative z-[3] px-[var(--gutter)] will-change-transform"
        >
          <motion.div
            initial={live ? { opacity: 0, scale: 0.94, y: "1rem" } : false}
            animate={{ opacity: 1, scale: 1, y: "0rem" }}
            transition={{ duration: 1, ease: EASE_OUT, delay: introDelay }}
          >
            <TransitionMovementsLogo variant="badge" />
          </motion.div>
        </motion.div>
      </div>

      {/* Dark welcome strip mirroring reference structure */}
      <div
        data-tone="deep"
        className="relative border-t border-white/10 bg-deep py-[clamp(2.75rem,5vw,4.5rem)] text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 grid w-full -translate-x-1/2 grid-cols-4 lg:w-[var(--container)]"
        >
          {[0, 1, 2, 3].map((column) => (
            <div key={column} className="border-l border-white/10 last:border-r" />
          ))}
        </div>

        <div className="relative z-[1] mx-auto flex w-[var(--container)] flex-col items-center gap-[1.25rem] text-center">
          <MaskedLineReveal
            tag="h1"
            text={welcomeTitle}
            immediate
            delay={introDelay + 0.15}
            stagger={0.08}
            duration={0.95}
            className="max-w-[26em] text-balance text-center font-[family-name:var(--font-heading)] text-[length:clamp(1.5rem,1.05rem+1.8vw,2.75rem)] uppercase leading-[1.15] tracking-[0.04em] text-white [font-weight:var(--heading-weight)]"
          />

          <motion.ul
            initial={live ? { opacity: 0, y: "0.75rem" } : false}
            animate={{ opacity: 1, y: "0rem" }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: introDelay + 0.35 }}
            aria-label="Core disciplines"
            className="flex flex-wrap items-center justify-center gap-x-[0.75rem] gap-y-[0.5rem] font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[0.16em] text-accent"
          >
            {pillars.map((pillar, i) => (
              <li key={pillar} className="flex items-center gap-[0.75rem]">
                {i > 0 && (
                  <span aria-hidden="true" className="text-white/40">
                    •
                  </span>
                )}
                <span>{pillar}</span>
              </li>
            ))}
          </motion.ul>

          {primaryButton && (
            <motion.div
              initial={live ? { opacity: 0, y: "0.75rem" } : false}
              animate={{ opacity: 1, y: "0rem" }}
              transition={{ duration: 0.9, ease: EASE_OUT, delay: introDelay + 0.45 }}
              className="mt-[0.5rem]"
            >
              <HydraArrowPill text={primaryButton.text} href={primaryButton.href} tone="lime" />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroBrandShowcase;

import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import TransitionMovementsLogo from "@/components/kit/TransitionMovementsLogo";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type SummaryStatementBandProps = {
  title?: string;
  leadParagraph: string;
  secondaryParagraph: string;
  button?: { text: string; href: string };
  ariaLabel?: string;
  className?: string;
};

const SummaryStatementBand = ({
  title = "Transition Movements",
  leadParagraph,
  secondaryParagraph,
  button = { text: "Send Inquiry", href: "#contact" },
  ariaLabel,
  className,
}: SummaryStatementBandProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  return (
    <section
      data-tone="deep"
      aria-label={ariaLabel ?? title}
      className={cn("relative overflow-hidden bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 grid w-[var(--container)] -translate-x-1/2 grid-cols-4"
      >
        {[0, 1, 2, 3].map((column) => (
          <div key={column} className="border-l border-[color-mix(in_srgb,var(--deep-foreground)_8%,transparent)] last:border-r" />
        ))}
      </div>

      <div className="relative z-[1] mx-auto flex w-[var(--container)] flex-col items-start gap-[clamp(2rem,4vw,3.5rem)]">
        <div className="flex items-center gap-[1rem]">
          <TransitionMovementsLogo variant="mark" tone="deep" className="size-[3rem] border-accent/50" />
          <MaskedLineReveal
            tag="h2"
            text={title}
            stagger={0.06}
            duration={kit.base}
            ease={kit.ease}
            className="text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase leading-[1.08] tracking-[var(--heading-tracking)] text-white [font-weight:var(--heading-weight)]"
          />
        </div>

        <div className="grid w-full grid-cols-1 gap-[clamp(2rem,4vw,4rem)] border-t border-white/15 pt-[clamp(2rem,3.5vw,3rem)] lg:grid-cols-2">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: "1rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease }}
            className="text-balance text-[length:var(--text-body-lg)] leading-[1.45] tracking-[-0.02em] text-white"
          >
            {leadParagraph}
          </motion.p>

          <div className="flex flex-col items-start justify-between gap-[2rem]">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: "1rem" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
              className="text-balance text-[length:var(--text-body)] leading-[1.65] text-white/75"
            >
              {secondaryParagraph}
            </motion.p>

            {button && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: "1rem" }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.18 }}
              >
                <HydraArrowPill text={button.text} href={button.href} tone="lime" />
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SummaryStatementBand;

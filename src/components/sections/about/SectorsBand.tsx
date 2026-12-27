import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type SectorsBandProps = {
  label?: string;
  title?: string;
  sectors: string[];
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const wipe = [0.65, 0, 0.35, 1] as const;
const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const SectorsBand = ({
  label,
  title = "What We Do",
  sectors,
  imageSrc,
  imageAlt = "",
  ariaLabel,
  className,
}: SectorsBandProps) => {
  const mediaRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const { scrollYProgress } = useScroll({ target: mediaRef, offset: ["start end", "center center"] });
  const clipPath = useTransform(scrollYProgress, (p) => {
    const a = 1 - clamp01(p);
    return `inset(0% calc((100% - var(--container)) / 2 * ${a}) 0% calc((100% - var(--container)) / 2 * ${a}))`;
  });

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative z-10 flex flex-col bg-background text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center gap-[clamp(1.5rem,2.8vw,2.5rem)] py-[clamp(4.5rem,7.5vw,7rem)] text-center">
        {label && (
          <motion.div
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: kit.fast, ease: wipe }}
            className="origin-center bg-accent px-[0.65rem] py-[0.3rem] text-accent-foreground"
          >
            <motion.p
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: kit.fast, delay: kit.fast }}
              className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[0.12em]"
            >
              {label}
            </motion.p>
          </motion.div>
        )}

        <MaskedLineReveal
          tag="h2"
          text={title}
          stagger={0.05}
          duration={kit.base}
          ease={kit.ease}
          className="mx-auto max-w-[18em] text-balance text-center font-[family-name:var(--font-heading)] text-[length:clamp(1.625rem,1.2rem+1.6vw,2.75rem)] uppercase leading-[1.15] tracking-[0.02em] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
        />

        <ul className="mx-auto flex w-full max-w-[42rem] flex-col border-t border-border">
          {sectors.map((sector, index) => (
            <motion.li
              key={sector}
              initial={reduce ? false : { opacity: 0, y: "0.75rem" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: kit.fast,
                ease: kit.ease,
                delay: Math.min(index * 0.03, 0.35),
              }}
              className="grid grid-cols-[2.5rem_1fr_2.5rem] items-center border-b border-border py-[0.9rem] transition-colors hover:bg-card/60"
            >
              <span className="justify-self-start font-[family-name:var(--font-label)] text-[length:0.75rem] tabular-nums text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[0.14em] text-foreground">
                {sector}
              </span>
              <span aria-hidden="true" />
            </motion.li>
          ))}
        </ul>
      </div>

      {imageSrc && (
        <motion.div
          ref={mediaRef}
          initial={reduce ? false : "hidden"}
          whileInView="shown"
          viewport={{ once: true, amount: 0.1 }}
          className="relative h-[54svh] w-full overflow-hidden lg:h-[68svh]"
        >
          <motion.div
            data-nav-dark
            style={reduce ? undefined : { clipPath }}
            className="absolute inset-0 overflow-hidden will-change-[clip-path]"
          >
            <motion.div
              variants={{
                hidden: { scale: 1.07 },
                shown: { scale: 1, transition: { duration: kit.slow, ease: kit.ease } },
              }}
              className="absolute inset-0"
            >
              <ImageScrollParallax
                imageSrc={imageSrc}
                imageAlt={imageAlt}
                strength={0.18}
                className="absolute inset-0 aspect-auto h-full rounded-none"
              />
            </motion.div>

            <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid grid-cols-4">
              {[0, 1, 2, 3].map((column) => (
                <div key={column} className="relative h-full">
                  <motion.div
                    variants={{
                      hidden: { scaleY: 1 },
                      shown: {
                        scaleY: 0,
                        transition: { duration: kit.base, ease: wipe, delay: column * 0.05 },
                      },
                    }}
                    className="absolute inset-0 origin-top bg-background"
                  />
                  {column > 0 && (
                    <motion.div
                      variants={{
                        hidden: { scaleY: 0 },
                        shown: {
                          scaleY: 1,
                          transition: { duration: kit.slow, ease: wipe, delay: 0.18 + column * 0.06 },
                        },
                      }}
                      className="absolute inset-y-0 left-0 w-px origin-top bg-white/25"
                    />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default SectorsBand;

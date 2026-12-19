import { useRef, type ReactNode } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

// Slow, settling curve: things arrive like paint drying, never bounce.
export const ease = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "p" | "li" | "figure" | "section";
};

export function Reveal({ children, delay = 0, y = 40, className, as = "div" }: RevealProps) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.1, ease, delay }}
    >
      {children}
    </Tag>
  );
}

/** Headline that rises in word by word. `accent` words render in crimson italic. */
export function SplitWords({
  text,
  accent = [],
  delay = 0,
  inView = false,
  stagger = 0.08,
}: {
  text: string;
  accent?: string[];
  delay?: number;
  inView?: boolean;
  stagger?: number;
}) {
  const words = text.split(" ");
  const trigger = inView
    ? { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } }
    : { animate: "show" };
  return (
    <motion.span initial="hide" {...trigger} aria-label={text} style={{ display: "inline" }}>
      {words.map((word, i) => (
        <span className="word" key={i} aria-hidden>
          <motion.span
            variants={{ hide: { y: "110%" }, show: { y: "0%" } }}
            transition={{ duration: 1.1, ease, delay: delay + i * stagger }}
          >
            {accent.includes(word) ? <em>{word}</em> : word}
          </motion.span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </motion.span>
  );
}

/** Button wrapper that leans gently toward the cursor. */
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  return (
    <motion.span
      ref={ref}
      className="magnetic"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.3);
        y.set((e.clientY - r.top - r.height / 2) * 0.4);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/** Image that drifts slower than the page, inside a box that unveils on entry. */
export function ParallaxImage({
  src,
  alt,
  className,
  amount = 80,
}: {
  src: string;
  alt: string;
  className?: string;
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // observe the unclipped wrapper: a clip-path on the target hides it from the observer
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-amount, amount]);
  return (
    <div ref={ref} className={className} style={{ overflow: "hidden" }}>
      <motion.div
        style={{ height: "100%" }}
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        animate={inView ? { clipPath: "inset(0% 0 0 0)" } : undefined}
        transition={{ duration: 1.4, ease }}
      >
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          style={{ y }}
          initial={{ scale: 1.35 }}
          animate={inView ? { scale: 1.18 } : undefined}
          transition={{ duration: 1.8, ease }}
        />
      </motion.div>
    </div>
  );
}

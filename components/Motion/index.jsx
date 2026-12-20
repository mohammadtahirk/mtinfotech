'use client';
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/**
 * Motion.dev style top scroll progress indicator.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 inset-x-0 h-[2px] bg-accent origin-left z-[60] pointer-events-none"
    />
  );
}

/**
 * React Bits inspired BlurText: word-by-word blur-to-sharp entrance.
 */
export function BlurText({
  text,
  className = "",
  delay = 0,
  step = 0.06,
  as = "span",
  inView = false,
}) {
  const words = text.split(" ");
  const Tag = as;

  return (
    <Tag className={`inline-block ${className}`}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          className="inline-block will-change-transform"
          initial={{ opacity: 0, filter: "blur(10px)", y: 14 }}
          {...(inView
            ? {
                whileInView: { opacity: 1, filter: "blur(0px)", y: 0 },
                viewport: { once: true, amount: "some" },
              }
            : {
                animate: { opacity: 1, filter: "blur(0px)", y: 0 },
              })}
          transition={{
            duration: 0.55,
            delay: delay + idx * step,
            ease: EDITORIAL_EASE,
          }}
        >
          {word}
          {idx < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </Tag>
  );
}

/**
 * Annnimate / Motion.dev inspired masked slide-up reveal.
 * Triggers whileInView on the un-translated outer wrapper so the clipped
 * inner span can never get stuck invisible below the overflow boundary.
 */
export function SplitReveal({ children, delay = 0, className = "" }) {
  return (
    <motion.span
      className={`block overflow-hidden pb-[0.16em] -mb-[0.16em] ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
    >
      <motion.span
        className="block will-change-transform"
        variants={{
          hidden: { y: "100%", opacity: 0 },
          visible: {
            y: "0%",
            opacity: 1,
            transition: {
              duration: 0.65,
              delay,
              ease: EDITORIAL_EASE,
            },
          },
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/**
 * Crisp vertical fade-up reveal for sections and blocks.
 */
export function FadeUp({
  children,
  delay = 0,
  y = 22,
  className = "",
  as = "div",
}) {
  const Component = motion[as] || motion.div;
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.6, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </Component>
  );
}

/**
 * Staggered container + item pair for clean grid & list reveals.
 */
export function StaggerGrid({ children, className = "", stagger = 0.08 }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: EDITORIAL_EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Aceternity UI / React Bits inspired cursor-tracking SpotlightCard.
 * Works delicately in both light and dark modes.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(224, 79, 31, 0.11)",
}) {
  const ref = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const background = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 70%)`;

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px z-10 transition-opacity duration-300"
        style={{ background, opacity: hovered ? 1 : 0 }}
      />
      <div className="relative z-20 h-full w-full">{children}</div>
    </div>
  );
}

/**
 * Motion.dev / React Bits inspired subtle spring magnetic wrapper for CTAs.
 */
export function MagneticButton({ children, className = "", strength = 0.22 }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Magic UI inspired NumberTicker: animates values like "3+", "25+", "99%", "+230%".
 */
export function NumberTicker({ value, className = "", duration = 1.25 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: "some" });

  const match = String(value).match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  const prefix = match ? match[1] : "";
  const target = match ? parseFloat(match[2]) : 0;
  const suffix = match ? match[3] : String(value);

  const [display, setDisplay] = useState(match ? 0 : null);

  useEffect(() => {
    if (!isInView || !match) return;
    let rafId;
    const start = performance.now();
    const ms = duration * 1000;

    const tick = (now) => {
      const progress = Math.min((now - start) / ms, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, duration]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {match ? `${prefix}${display ?? 0}${suffix}` : value}
    </span>
  );
}

/**
 * Motion.dev scroll-linked subtle vertical parallax frame.
 */
export function ParallaxFrame({ children, className = "", offset = 28 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="w-full h-full will-change-transform scale-[1.06]">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Magic UI inspired subtle travelling BorderBeam overlay.
 */
export function BorderBeam({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`border-beam pointer-events-none absolute inset-0 rounded-[inherit] ${className}`}
    />
  );
}

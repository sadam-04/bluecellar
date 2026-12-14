"use client";

import { useEffect, useRef, useState, type ComponentPropsWithoutRef, type ElementType } from "react";

type AnimatedProps<T extends ElementType> = {
  as?: T;
  /** An animate.css animation name, e.g. "fadeInUp". */
  animation?: string;
} & ComponentPropsWithoutRef<T>;

/**
 * Port of the Gutenify theme's animate.min.js: the element starts hidden
 * (`.animated` sets opacity 0) and plays its animation the first time it
 * scrolls into view.
 */
export function Animated<T extends ElementType = "div">({
  as,
  animation = "fadeInUp",
  className,
  ...rest
}: AnimatedProps<T>) {
  const Tag: ElementType = as ?? "div";
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setInView(true);
        observer.disconnect();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const classes = ["animated", `animated-${animation}`, className, inView && animation]
    .filter(Boolean)
    .join(" ");

  return <Tag ref={ref} className={classes} {...rest} />;
}

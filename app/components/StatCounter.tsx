"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
  duration?: number;
}

export default function StatCounter({
  target,
  prefix = "",
  suffix = "",
  decimals = 0,
  className = "",
  duration = 1600,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setStarted(true); obs.disconnect(); }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const steps = 60;
    const increment = target / steps;
    let cur = 0;
    const t = setInterval(() => {
      cur += increment;
      if (cur >= target) { setCount(target); clearInterval(t); }
      else setCount(cur);
    }, duration / steps);
    return () => clearInterval(t);
  }, [started, target, duration]);

  const display =
    decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toLocaleString();

  return (
    <span ref={ref} className={className}>
      {prefix}{display}{suffix}
    </span>
  );
}

"use client";
import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";

const stats = [
  { value: 22, suffix: "", label: "Anos de mercado" },
  { value: 1.4, suffix: " bi", prefix: "R$ ", label: "Em imóveis negociados", decimals: 1 },
  { value: 680, suffix: "+", label: "Famílias atendidas" },
  { value: 96, suffix: "%", label: "Clientes que retornam" },
];

function Counter({ value, decimals = 0, prefix = "", suffix = "" }: { value: number; decimals?: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, { duration: 2.4, ease: [0.22, 1, 0.36, 1], onUpdate: setN });
    return () => c.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {n.toLocaleString("pt-BR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="border-y border-bone/10 px-6 py-28 md:px-12">
      <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-y-16 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className="border-l border-bone/10 pl-6">
            <p className="font-serif text-5xl font-light md:text-7xl">
              <Counter value={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.25em] text-mist">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

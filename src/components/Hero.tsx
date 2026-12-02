"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ease } from "./Reveal";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const barScale = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <div className="kenburns absolute inset-0">
          <Image
            src="/images/hero.png"
            alt="Villa de vidro sobre o oceano ao anoitecer"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </motion.div>

      {/* Color grade + vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/10 to-ink" />
      <div className="absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.65)_100%)]" />

      {/* Letterbox bars: open like a curtain on load, retract on scroll */}
      {(["top-0 origin-top", "bottom-0 origin-bottom"] as const).map((pos) => (
        <motion.div key={pos} style={{ scaleY: barScale }} className={`absolute inset-x-0 z-10 ${pos}`}>
          <motion.div
            initial={{ height: "50vh" }}
            animate={{ height: "9vh" }}
            transition={{ duration: 2, ease }}
            className="bg-ink"
          />
        </motion.div>
      ))}

      <motion.div
        style={{ opacity: fade }}
        className="relative z-20 flex h-full flex-col justify-end px-6 pb-[16vh] md:px-12"
      >
        <div className="mx-auto w-full max-w-[1600px]">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1.6 }}
            className="eyebrow mb-6"
          >
            Imobiliária de alto padrão — desde 2004
          </motion.p>
          <h1 className="font-serif text-[13vw] font-light leading-[0.9] tracking-tight md:text-[8.5vw]">
            {["Onde a vida", "encontra o horizonte"].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className={`block ${i === 1 ? "italic text-bone/90" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.6, delay: 1.2 + i * 0.18, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 2.1, ease }}
            className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          >
            <p className="max-w-md text-sm leading-relaxed text-bone/70 md:text-base">
              Curadoria de residências singulares no litoral, nas serras e nas cidades. Cada imóvel, uma narrativa.
            </p>
            <a href="#imoveis" className="group flex items-center gap-4 text-xs uppercase tracking-[0.3em]">
              Explorar coleção
              <span className="h-px w-16 bg-gold transition-all duration-700 group-hover:w-28" />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

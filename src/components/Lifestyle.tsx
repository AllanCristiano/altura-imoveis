"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MaskedLine, Reveal } from "./Reveal";

export default function Lifestyle() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Image starts inset like a framed photo and expands to full bleed
  const clip = useTransform(scrollYProgress, [0.1, 0.45], ["inset(12% 18% 12% 18%)", "inset(0% 0% 0% 0%)"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);

  return (
    <section id="estilo" ref={ref} className="relative h-[180vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div style={{ clipPath: clip }} className="absolute inset-0">
          <motion.div style={{ scale }} className="absolute inset-0">
            <Image src="/images/life.png" alt="Suíte com vista para o mar ao amanhecer" fill sizes="100vw" className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-ink/45" />
        </motion.div>

        <div className="relative z-10 flex h-full items-center px-6 md:px-12">
          <div className="mx-auto w-full max-w-[1600px]">
            <p className="eyebrow mb-6">Estilo de vida</p>
            <h2 className="max-w-4xl font-serif text-5xl font-light leading-[1] md:text-8xl">
              <MaskedLine text="Acordar com o mar." />
              <MaskedLine text="Dormir com as estrelas." delay={0.15} className="italic text-bone/85" />
            </h2>
            <Reveal delay={0.3}>
              <div className="mt-12 grid max-w-3xl gap-8 text-sm text-bone/75 md:grid-cols-3">
                <p><span className="mb-2 block font-serif text-2xl text-gold">Curadoria</span>Imóveis visitados e avaliados pessoalmente pela nossa equipe.</p>
                <p><span className="mb-2 block font-serif text-2xl text-gold">Discrição</span>Negociações off-market com total confidencialidade.</p>
                <p><span className="mb-2 block font-serif text-2xl text-gold">Concierge</span>Do primeiro tour à mudança, cuidamos de cada detalhe.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

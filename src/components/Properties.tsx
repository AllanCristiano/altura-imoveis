"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MaskedLine } from "./Reveal";

const properties = [
  { img: "/images/p1.png", name: "Casa Mata Atlântica", place: "Itamambuca, SP", area: "820 m²", suites: 5, price: "R$ 14,8 mi" },
  { img: "/images/p2.png", name: "Cobertura Horizonte", place: "Jardins, São Paulo", area: "540 m²", suites: 4, price: "R$ 22,5 mi" },
  { img: "/images/p3.png", name: "Villa Maré", place: "Trancoso, BA", area: "960 m²", suites: 6, price: "R$ 18,9 mi" },
  { img: "/images/p4.png", name: "Refúgio da Serra", place: "Campos do Jordão, SP", area: "710 m²", suites: 5, price: "R$ 11,2 mi" },
];

export default function Properties() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref });
  // Vertical scroll drives a horizontal film strip
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-68%"]);

  return (
    <section id="imoveis" ref={ref} className="relative h-[400vh] bg-coal">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="mx-auto mb-10 flex w-full max-w-[1600px] items-end justify-between px-6 md:px-12">
          <div>
            <p className="eyebrow mb-4">Coleção 2026</p>
            <h2 className="font-serif text-5xl font-light md:text-7xl">
              <MaskedLine text="Residências em destaque" />
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm text-mist md:block">
            Uma seleção restrita de imóveis disponíveis sob consulta reservada.
          </p>
        </div>

        <motion.div style={{ x }} className="flex gap-6 pl-6 md:gap-10 md:pl-12">
          {properties.map((p, i) => (
            <article key={p.name} className="group relative w-[82vw] shrink-0 md:w-[52vw]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={p.img}
                  alt={p.name}
                  fill
                  sizes="(min-width:768px) 52vw, 82vw"
                  className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 font-serif text-sm italic text-bone/70">
                  {String(i + 1).padStart(2, "0")} / {String(properties.length).padStart(2, "0")}
                </span>
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between md:inset-x-8 md:bottom-8">
                  <div>
                    <h3 className="font-serif text-3xl md:text-5xl">{p.name}</h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.3em] text-bone/70">{p.place}</p>
                  </div>
                  <p className="font-serif text-xl text-gold md:text-2xl">{p.price}</p>
                </div>
              </div>
              <div className="mt-4 flex gap-8 text-xs uppercase tracking-[0.25em] text-mist">
                <span>{p.area}</span>
                <span>{p.suites} suítes</span>
                <a href="#contato" className="ml-auto text-bone transition-colors hover:text-gold">
                  Ver detalhes →
                </a>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

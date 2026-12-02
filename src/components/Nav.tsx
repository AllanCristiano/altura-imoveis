"use client";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { ease } from "./Reveal";

const links = [
  { href: "#imoveis", label: "Imóveis" },
  { href: "#estilo", label: "Estilo de vida" },
  { href: "#contato", label: "Contato" },
];

export default function Nav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 80));

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.2, delay: 2.2, ease }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-700 ${
        solid ? "bg-ink/70 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-12">
        <a href="#" className="font-serif text-2xl tracking-wide">
          Altura<span className="text-gold">.</span>
        </a>
        <ul className="hidden gap-10 text-xs uppercase tracking-[0.3em] text-bone/80 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-gold">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contato"
          className="border border-bone/30 px-5 py-2.5 text-[0.7rem] uppercase tracking-[0.3em] transition-colors hover:border-gold hover:text-gold"
        >
          Agendar visita
        </a>
      </nav>
    </motion.header>
  );
}

"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, type FormEvent } from "react";
import { MaskedLine, Reveal } from "./Reveal";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: conectar a um CRM / API de leads
    setSent(true);
  }

  const field =
    "w-full border-b border-bone/25 bg-transparent py-3 text-bone placeholder:text-bone/40 outline-none transition-colors focus:border-gold";

  return (
    <section id="contato" ref={ref} className="relative overflow-hidden px-6 py-32 md:px-12 md:py-44">
      <motion.div style={{ y }} className="absolute -inset-y-[15%] inset-x-0">
        <Image src="/images/cta.png" alt="" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-ink/75" />

      <div className="relative mx-auto grid max-w-[1600px] gap-16 md:grid-cols-2">
        <div>
          <p className="eyebrow mb-6">Visita privada</p>
          <h2 className="font-serif text-5xl font-light leading-[1] md:text-7xl">
            <MaskedLine text="Seu próximo" />
            <MaskedLine text="capítulo começa aqui." delay={0.15} className="italic" />
          </h2>
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-md text-bone/70">
              Conte o que você procura. Um consultor sênior retorna em até 24 horas com uma seleção personalizada.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          {sent ? (
            <div className="flex h-full flex-col justify-center border border-gold/40 p-10">
              <p className="font-serif text-4xl">Obrigado.</p>
              <p className="mt-4 text-bone/70">Recebemos seu contato. Em breve um consultor falará com você.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-8 border border-bone/10 bg-ink/40 p-8 backdrop-blur-md md:p-12">
              <input required name="nome" placeholder="Nome" className={field} />
              <div className="grid gap-8 md:grid-cols-2">
                <input required type="email" name="email" placeholder="E-mail" className={field} />
                <input required type="tel" name="telefone" placeholder="Telefone" className={field} />
              </div>
              <select name="interesse" defaultValue="" className={`${field} [&>option]:bg-ink`}>
                <option value="" disabled>Tipo de imóvel</option>
                <option>Casa de praia</option>
                <option>Cobertura</option>
                <option>Casa de campo</option>
                <option>Investimento</option>
              </select>
              <textarea name="mensagem" rows={3} placeholder="Conte um pouco sobre o que procura" className={field} />
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-4 bg-gold py-4 text-xs uppercase tracking-[0.3em] text-ink transition-colors hover:bg-bone"
              >
                Solicitar curadoria
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

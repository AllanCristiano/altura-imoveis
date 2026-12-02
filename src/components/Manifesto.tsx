"use client";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./Reveal";

const text =
  "Não vendemos metros quadrados. Encontramos o lugar onde a luz da manhã, o silêncio e a paisagem se tornam parte de quem você é.";

export default function Manifesto() {
  const textRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: textRef, offset: ["start 80%", "end 45%"] });
  const words = text.split(" ");

  const imgRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: imgP } = useScroll({ target: imgRef, offset: ["start end", "end start"] });
  const imgY = useTransform(imgP, [0, 1], ["-10%", "10%"]);

  return (
    <section className="relative px-6 py-32 md:px-12 md:py-48">
      <div className="mx-auto grid max-w-[1600px] gap-16 md:grid-cols-12">
        <div className="md:col-span-7">
          <Reveal>
            <p className="eyebrow mb-10">Manifesto</p>
          </Reveal>
          <div ref={textRef}>
            <p className="font-serif text-4xl font-light leading-[1.15] md:text-6xl">
              {words.map((w, i) => (
                <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                  {w}
                </Word>
              ))}
            </p>
          </div>
        </div>
        <div className="md:col-span-4 md:col-start-9">
          <div ref={imgRef} className="relative aspect-[3/4] overflow-hidden">
            <motion.div style={{ y: imgY }} className="absolute -inset-y-[12%] inset-x-0">
              <Image
                src="/images/detail.png"
                alt="Escada em travertino com corrimão de latão"
                fill
                sizes="(min-width:768px) 33vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </div>
          <Reveal delay={0.2}>
            <p className="mt-6 text-sm leading-relaxed text-mist">
              Mais de duas décadas guiando famílias, colecionadores e investidores até endereços que não estão em
              nenhum portal.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  );
}

import { Reveal } from "./Reveal";

export default function Testimonial() {
  return (
    <section className="px-6 py-32 md:px-12 md:py-48">
      <div className="mx-auto max-w-5xl text-center">
        <Reveal>
          <p className="font-serif text-8xl leading-none text-gold/60">“</p>
          <blockquote className="font-serif text-3xl font-light italic leading-snug md:text-5xl">
            Eles não nos mostraram casas. Nos mostraram a vida que poderíamos ter. Três visitas depois, estávamos em
            casa.
          </blockquote>
          <p className="mt-10 text-xs uppercase tracking-[0.3em] text-mist">Família R. — Villa em Trancoso</p>
        </Reveal>
      </div>
    </section>
  );
}

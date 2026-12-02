export default function Footer() {
  return (
    <footer className="px-6 pb-10 pt-24 md:px-12">
      <div className="mx-auto max-w-[1600px]">
        <p className="font-serif text-[22vw] font-light leading-[0.8] tracking-tight text-bone/[0.06] md:text-[16vw]">
          Altura
        </p>
        <div className="mt-10 flex flex-col gap-6 border-t border-bone/10 pt-8 text-xs uppercase tracking-[0.25em] text-mist md:flex-row md:justify-between">
          <p>© 2026 Altura Imóveis · CRECI 00000-J</p>
          <p>São Paulo · Trancoso · Campos do Jordão</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-gold">Instagram</a>
            <a href="#" className="hover:text-gold">WhatsApp</a>
            <a href="#" className="hover:text-gold">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

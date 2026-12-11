import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { whatsappLink } from "@/data/site";
import { Reveal, ScrollFx } from "./motion";
import { WhatsAppIcon } from "./WhatsAppButton";

type Variant = "dark" | "light" | "accent" | "outline" | "outline-light";

const variants: Record<Variant, string> = {
  dark: "bg-ink text-white hover:bg-bronze",
  light: "bg-white text-ink hover:bg-stone",
  accent: "bg-accent text-white hover:bg-bronze",
  outline: "border border-ink text-ink hover:bg-ink hover:text-white",
  "outline-light": "border border-white/70 text-white hover:bg-white hover:text-ink",
};

const base = "inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.08em] transition-colors";

export function ButtonLink({ href, children, variant = "dark" }: { href: string; children: React.ReactNode; variant?: Variant }) {
  return <Link href={href} className={`${base} ${variants[variant]}`}>{children}</Link>;
}

export function WhatsAppCta({ message, label = "WhatsApp'tan Yazın", variant = "dark" }: { message?: string; label?: string; variant?: Variant }) {
  return (
    <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={`${base} ${variants[variant]}`}>
      <WhatsAppIcon />
      {label}
    </a>
  );
}

export function ArrowLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.08em] ${light ? "text-white" : "text-ink"}`}>
      <span className={`border-b pb-1 ${light ? "border-white/50" : "border-ink/30"} group-hover:border-current`}>{children}</span>
      <span aria-hidden="true">→</span>
    </Link>
  );
}

export function SectionHeading({ eyebrow, title, text, align = "left" }: { eyebrow?: string; title: string; text?: string; align?: "left" | "center" }) {
  return (
    <Reveal className={`mb-10 max-w-2xl md:mb-14 ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow text-bronze">{eyebrow}</p>}
      <h2 className="mt-4 font-heading text-3xl leading-[1.15] sm:text-4xl">{title}</h2>
      {text && <p className="mt-5 leading-relaxed text-muted">{text}</p>}
    </Reveal>
  );
}

// Fotoğraflı sayfa başlığı
export function PageHero({ eyebrow, title, text, image }: { eyebrow?: string; title: string; text?: string; image: StaticImageData }) {
  return (
    <section className="relative flex min-h-[340px] items-end md:min-h-[420px] overflow-hidden bg-ink">
      <ScrollFx kind="bg" className="absolute inset-0">
        <Image src={image} alt="" fill priority placeholder="blur" sizes="100vw" className="object-cover" />
      </ScrollFx>
      <div className="absolute inset-0 bg-[#3a2a20]/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d15]/70 to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pt-32 pb-14 text-white">
        <Reveal>
          {eyebrow && <p className="eyebrow text-white/75">{eyebrow}</p>}
          <h1 className="mt-3 font-heading text-5xl sm:text-6xl">{title}</h1>
          {text && <p className="mt-4 max-w-xl leading-relaxed text-white/80">{text}</p>}
        </Reveal>
      </div>
    </section>
  );
}

// Fotoğraf üzerinde teklif çağrısı
export function CtaBand({ image }: { image: StaticImageData }) {
  return (
    <section className="relative overflow-hidden bg-ink">
      <Image src={image} alt="" fill placeholder="blur" sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[#33251c]/70" />
      <Reveal className="relative mx-auto max-w-3xl px-6 py-16 md:py-28 text-center text-white">
        <p className="eyebrow text-white/70">Ücretsiz ölçü ve keşif</p>
        <h2 className="mt-5 font-heading text-3xl leading-tight sm:text-5xl">
          Pencereniz için en doğru perdeyi birlikte seçelim.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-white/80">
          Ölçülerinizi ve beğendiğiniz modeli yazın, size en kısa sürede fiyat bilgisi verelim.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <WhatsAppCta label="Teklif Alın" variant="accent" />
          <ButtonLink href="/iletisim" variant="outline-light">İletişim</ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}

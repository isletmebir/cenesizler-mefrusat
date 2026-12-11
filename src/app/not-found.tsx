import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-6 py-32 text-center">
      <p className="eyebrow text-bronze">404</p>
      <h1 className="mt-4 font-heading text-4xl">Sayfa bulunamadı</h1>
      <p className="mt-4 text-muted">Aradığınız sayfa taşınmış veya kaldırılmış olabilir.</p>
      <div className="mt-10">
        <ButtonLink href="/">Ana sayfaya dön</ButtonLink>
      </div>
    </section>
  );
}

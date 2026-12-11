import Link from "next/link";
import { site } from "@/data/site";

// Perde işareti: topuzlu korniş; ortadan bağlanmış, pileli ve alta doğru incelen iki fon kanadı
function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        {/* pileler kumaşta boşluk olarak kesilir; logo her zeminde aynı görünür */}
        <mask id="perde-pile" maskUnits="userSpaceOnUse" x="0" y="0" width="32" height="32">
          <rect width="32" height="32" fill="#fff" />
          <path
            d="M7.6 5.2C7.4 10 6.8 14.5 6.2 17.2M6.2 19.4C6.3 23 6 26.6 5.4 29.6M24.4 5.2C24.6 10 25.2 14.5 25.8 17.2M25.8 19.4C25.7 23 26 26.6 26.6 29.6"
            stroke="#000"
            strokeWidth=".8"
            strokeLinecap="round"
            fill="none"
          />
        </mask>
      </defs>
      <path d="M3 3h26" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="2.4" cy="3" r="1.25" fill="currentColor" />
      <circle cx="29.6" cy="3" r="1.25" fill="currentColor" />
      <g fill="currentColor" mask="url(#perde-pile)">
        <path d="M4.6 4.6H13.8C13 9.8 10.4 14.6 8 18c.8 4.4 0 8.6-2 12.4H4.6Z" />
        <path d="M27.4 4.6H18.2C19 9.8 21.6 14.6 24 18c-.8 4.4 0 8.6 2 12.4h1.4Z" />
      </g>
      <path d="M4.2 18.2h4M27.8 18.2h-4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ light = false, onClick }: { light?: boolean; onClick?: () => void }) {
  const [first, ...rest] = site.name.split(" ");
  return (
    <Link href="/" onClick={onClick} className="flex items-center gap-3" aria-label={`${site.name} ana sayfa`}>
      <Mark className={`h-10 w-10 ${light ? "text-accent" : "text-bronze"}`} />
      <span className="flex flex-col leading-none">
        <span className={`text-lg font-semibold tracking-[0.18em] uppercase ${light ? "text-white" : "text-ink"}`}>{first}</span>
        <span className={`mt-1 text-[0.6rem] tracking-[0.36em] uppercase ${light ? "text-white/60" : "text-muted"}`}>
          {rest.join(" ")} · {site.city}
        </span>
      </span>
    </Link>
  );
}

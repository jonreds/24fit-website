import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { COMING_SOON_CLUBS } from "@/data/constants";

// Sezione home "Nuova apertura": mostra le sedi in arrivo (comingSoon)
export function NewOpening() {
  if (COMING_SOON_CLUBS.length === 0) return null;

  return (
    <section id="nuova-apertura" className="bg-black text-white relative overflow-hidden !py-16 md:!py-20">
      <div className="container relative z-10">
        {COMING_SOON_CLUBS.map((club) => (
          <div
            key={club.id}
            className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8"
          >
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--brand)] text-white text-sm font-bold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                Nuova apertura
              </span>
              <h2 className="text-white uppercase mt-5 mb-4">
                {club.city} <span className="text-[var(--brand)]">·</span> {club.openingYear}
              </h2>
              <p className="flex items-center gap-2 text-white/80 font-semibold mb-3">
                <MapPin size={18} className="text-[var(--brand)] shrink-0" />
                {club.fullAddress}
              </p>
              <p className="text-lg text-white">
                Un nuovo club 24FIT, aperto 24/7. Entra nella lista Founder e sii tra i primi ad allenarti.
              </p>
            </div>

            <Link href={`/palestre/${club.slug}`} className="btn btn-primary shrink-0 w-full sm:w-auto self-start lg:self-center !px-6 sm:!px-10 text-center">
              Scopri e iscriviti alla lista
              <ArrowRight size={18} />
            </Link>
          </div>
        ))}
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute -right-4 -bottom-6 text-[14rem] md:text-[18rem] leading-none font-black text-white/[0.06] select-none"
      >
        NEW
      </div>
    </section>
  );
}

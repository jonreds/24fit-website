import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { COMING_SOON_CLUBS } from "@/data/constants";

// Sezione home "Nuova apertura": mostra le sedi in arrivo (comingSoon)
export function NewOpening() {
  if (COMING_SOON_CLUBS.length === 0) return null;

  return (
    <section id="nuova-apertura" className="bg-[var(--brand)] relative overflow-hidden !py-14 md:!py-20">
      <div className="container relative z-10 space-y-8">
        {COMING_SOON_CLUBS.map((club) => (
          <div
            key={club.id}
            className="relative overflow-hidden bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.25)] p-6 sm:p-10 lg:p-14"
          >
            {/* Watermark */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-3 -bottom-8 md:-bottom-12 text-[9rem] md:text-[15rem] leading-none font-black text-[#f6a21c]/20 select-none"
            >
              NEW
            </div>

            <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black text-white text-sm font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-[var(--brand)] animate-pulse" />
                  Nuova apertura
                </span>
                <h2 className="text-gray-900 uppercase mt-5 mb-4">
                  {club.city} ·{" "}
                  <span className="inline-block bg-[var(--brand)] text-gray-900 px-2 md:px-3 rounded-xl">{club.openingYear}</span>
                </h2>
                <p className="flex items-center gap-2 text-gray-900 font-semibold mb-3">
                  <MapPin size={18} className="shrink-0" />
                  {club.fullAddress}
                </p>
                <p className="text-lg text-gray-600">
                  Un nuovo club 24FIT, aperto 24/7. Entra nella lista Founder e sii tra i primi ad allenarti.
                </p>
              </div>

              <Link href={`/palestre/${club.slug}`} className="btn btn-dark shrink-0 w-full sm:w-auto self-start lg:self-center !px-4 sm:!px-10 !text-[13px] sm:!text-[0.9375rem] !tracking-[0.03em] sm:!tracking-[0.05em] text-center">
                Scopri e iscriviti alla lista
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

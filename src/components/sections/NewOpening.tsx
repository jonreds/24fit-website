import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { COMING_SOON_CLUBS } from "@/data/constants";

// Sezione home "Nuova apertura": mostra le sedi in arrivo (comingSoon)
export function NewOpening() {
  if (COMING_SOON_CLUBS.length === 0) return null;

  return (
    <section id="nuova-apertura" className="bg-white !py-14 md:!py-20">
      <div className="container space-y-8">
        {COMING_SOON_CLUBS.map((club) => {
          const image = club.images[0];
          return (
            <div
              key={club.id}
              className={`bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.18),0_4px_16px_rgba(0,0,0,0.06)] grid ${
                image ? "lg:grid-cols-2" : ""
              }`}
            >
              {image && (
                <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[440px] lg:order-2">
                  <Image
                    src={image}
                    alt={`${club.name}, prossima apertura`}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="p-6 sm:p-10 lg:p-14 flex flex-col justify-center items-start lg:order-1">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--brand)] text-white text-sm font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  Nuova apertura
                </span>
                <h2 className="text-gray-900 uppercase mt-5 mb-4">
                  {club.city} ·{" "}
                  <span className="inline-block bg-[var(--brand)] text-white px-2 md:px-3 rounded-xl">{club.openingYear}</span>
                </h2>
                <p className="flex items-center gap-2 text-gray-900 font-semibold mb-3">
                  <MapPin size={18} className="shrink-0 text-[var(--brand)]" />
                  {club.fullAddress}
                </p>
                <p className="text-lg text-gray-600">
                  Un nuovo club 24FIT, aperto 24/7. Lascia il tuo contatto e sii tra i primi ad allenarti.
                </p>

                <Link href={`/palestre/${club.slug}`} className="btn btn-primary mt-8 w-full sm:w-auto !px-6 sm:!px-10 text-center">
                  Entra tra i primi
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

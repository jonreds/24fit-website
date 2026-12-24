"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronDown,
  Clock,
  Crown,
  KeyRound,
  Loader2,
  MapPin,
  Network,
  PartyPopper,
} from "lucide-react";
import { Club } from "@/data/constants";

interface ComingSoonClubProps {
  club: Club;
}

const HIGHLIGHTS = [
  { icon: Clock, title: "Aperto 24/7", text: "Ti alleni quando vuoi tu, di giorno o di notte." },
  { icon: CalendarCheck, title: "365 giorni l'anno", text: "Nessun giorno di chiusura. Neanche a Natale." },
  { icon: KeyRound, title: "Badge o telefono", text: "Entri con il badge o direttamente dallo smartphone." },
  { icon: Network, title: "Un abbonamento, più sedi", text: "Con un solo abbonamento ti alleni in tutti i club 24FIT." },
];

const PERKS = [
  "Accesso prioritario: sai tutto prima degli altri",
  "Condizioni riservate ai primi iscritti",
  "Aggiornamenti in anteprima sull'apertura",
  "Zero impegni: iscriverti è gratis",
];

export function ComingSoonClub({ club }: ComingSoonClubProps) {
  const year = club.openingYear;
  const city = club.city;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(club.fullAddress)}`;

  const faqs = [
    {
      q: "Quando aprite?",
      a: `L'apertura è prevista nel ${year}. Lascia il tuo contatto: sarai tra i primi a sapere la data.`,
    },
    {
      q: "Dove siete?",
      a: `In ${club.fullAddress}.`,
      link: { href: googleMapsUrl, label: "Apri in Google Maps" },
    },
    {
      q: "Cosa include l'abbonamento?",
      a: "Accesso 24 ore su 24, 365 giorni l'anno, con badge o telefono. E con un solo abbonamento ti alleni in tutti i club 24FIT.",
    },
    {
      q: "Entrare tra i primi mi impegna a qualcosa?",
      a: "No. Iscriverti è gratis e non ti obbliga a niente: ti avvisiamo prima di tutti e decidi tu.",
    },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative pt-32 pb-20 bg-[var(--brand)] text-white overflow-hidden">
        <div className="container relative z-10">
          <Link
            href="/palestre"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-8 font-semibold"
          >
            <ArrowLeft size={18} />
            Tutti i club
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-brand-orange text-sm font-bold uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
              Prossima apertura · {year}
            </div>

            <h1 className="text-white uppercase mb-6">
              24FIT {city}
              <br />
              <span className="inline-block bg-white text-[var(--brand)] px-3 md:px-5 rounded-2xl mt-2 text-[0.8em] sm:text-[1em]">
                sta arrivando
              </span>
            </h1>

            <div className="flex items-start gap-2 text-white text-lg font-semibold mb-10">
              <MapPin size={22} className="mt-0.5 shrink-0" />
              <span>{club.fullAddress}</span>
            </div>

            <a
              href="#i-primi"
              className="btn bg-white !text-brand-orange hover:bg-white/90 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(0,0,0,0.15)] w-full sm:w-auto !px-6 sm:!px-10 text-center"
            >
              Entra tra i primi
              <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>

        {/* Big watermark */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-6 bottom-0 text-[22vw] leading-none font-black text-white/15 uppercase select-none hidden md:block"
        >
          {year}
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="bg-white">
        <div className="container">
          {club.pagePhoto ? (
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative aspect-[4/3] lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_24px_60px_-12px_rgba(0,0,0,0.25)]"
              >
                <Image
                  src={club.pagePhoto}
                  alt={`Si entra in 24FIT ${city}`}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
              <div>
                <div className="mb-8">
                  <h2 className="uppercase">
                    Allenati <span className="text-[var(--brand)]">senza orari</span>
                  </h2>
                  <p className="text-gray-600 text-lg mt-4">
                    A {city} arriva una palestra 24FIT: sempre aperta, zero code, zero scuse.
                  </p>
                </div>
                <HighlightCards className="grid sm:grid-cols-2 gap-4" />
              </div>
            </div>
          ) : (
            <>
              <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="uppercase">
                  Allenati <span className="text-[var(--brand)]">senza orari</span>
                </h2>
                <p className="text-gray-600 text-lg mt-4">
                  A {city} arriva una palestra 24FIT: sempre aperta, zero code, zero scuse.
                </p>
              </div>
              <HighlightCards className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" />
            </>
          )}
        </div>
      </section>

      {/* I PRIMI */}
      <section id="i-primi" className="bg-gray-50 scroll-mt-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--brand)] text-white text-sm font-bold uppercase tracking-wider mb-6">
                <Crown size={16} />
                I primi
              </div>
              <h2 className="text-gray-900 uppercase mb-6">
                I primi a entrare.
                <br />
                <span className="text-[var(--brand)]">Sempre.</span>
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                Lascia il tuo contatto: prima dell&apos;apertura di 24FIT {city} ti scriviamo noi. Accesso
                prioritario e vantaggi riservati a chi c&apos;era dall&apos;inizio.
              </p>
              <ul className="space-y-4">
                {PERKS.map((perk) => (
                  <li key={perk} className="flex items-center gap-3 font-semibold text-gray-900">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-[var(--brand)] text-white flex items-center justify-center">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    {perk}
                  </li>
                ))}
              </ul>
            </div>

            <SignupForm sede={club.slug} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white">
        <div className="container max-w-3xl">
          <h2 className="uppercase text-center mb-10">
            Domande <span className="text-[var(--brand)]">veloci</span>
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="group bg-gray-50 rounded-2xl p-6 open:shadow-md transition-shadow">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-lg">
                  {faq.q}
                  <ChevronDown
                    size={22}
                    className="shrink-0 text-[var(--brand)] transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="mt-4 text-gray-600">
                  {faq.a}
                  {faq.link && (
                    <>
                      {" "}
                      <a
                        href={faq.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-black underline underline-offset-4 decoration-[var(--brand)] decoration-2"
                      >
                        {faq.link.label}
                      </a>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="#i-primi" className="btn btn-primary">
              Entra tra i primi
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function HighlightCards({ className }: { className: string }) {
  return (
    <div className={className}>
      {HIGHLIGHTS.map((item, index) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.08 }}
          className="bg-gray-50 rounded-2xl p-6"
        >
          <div className="w-12 h-12 rounded-full bg-[var(--brand)] text-white flex items-center justify-center mb-4">
            <item.icon size={22} />
          </div>
          <h3 className="!text-lg xl:!text-xl !leading-tight font-bold uppercase mb-2">{item.title}</h3>
          <p className="text-gray-600 text-sm">{item.text}</p>
        </motion.div>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// FORM "I PRIMI"
// ═══════════════════════════════════════════════════════════════

type FieldErrors = Partial<Record<"nome" | "email" | "telefono" | "consenso", string>>;

function SignupForm({ sede }: { sede: string }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [consenso, setConsenso] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  // utm_source / utm_campaign dalla querystring, se presenti
  const readFonte = (): string | null => {
    const params = new URLSearchParams(window.location.search);
    const parts = [params.get("utm_source"), params.get("utm_campaign")]
      .map((v) => v?.trim())
      .filter(Boolean);
    return parts.length > 0 ? parts.join(" / ").slice(0, 255) : null;
  };

  const validate = (): FieldErrors => {
    const e: FieldErrors = {};
    if (nome.trim().length < 2) e.nome = "Inserisci il tuo nome";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) e.email = "Inserisci un'email valida";
    if (telefono.trim() && !/^\+?\d{6,15}$/.test(telefono.replace(/[\s.\-()/]/g, ""))) {
      e.telefono = "Il numero non sembra valido";
    }
    if (!consenso) e.consenso = "Per entrare nella lista devi accettare l'informativa privacy";
    return e;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setFormError(null);
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email, telefono, consenso, sede, fonte: readFonte(), website }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        if (data.field) setErrors({ [data.field]: data.error });
        else setFormError(data.error || "Qualcosa è andato storto. Riprova.");
        setStatus("idle");
        return;
      }
      setStatus("done");
    } catch {
      setFormError("Connessione assente. Controlla la rete e riprova.");
      setStatus("idle");
    }
  };

  if (status === "done") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[var(--brand)] text-white rounded-3xl p-8 md:p-10 text-center shadow-[0_20px_60px_-15px_rgba(0,0,0,0.25)]"
        role="status"
      >
        <div className="w-16 h-16 rounded-full bg-white text-[var(--brand)] flex items-center justify-center mx-auto mb-6">
          <PartyPopper size={30} />
        </div>
        <h3 className="text-white uppercase text-3xl font-black mb-3">Sei dentro.</h3>
        <p className="text-white text-lg font-semibold">Ti avvisiamo prima di tutti.</p>
        <p className="text-white/90 mt-4">Sei tra i primi. Ci vediamo in palestra.</p>
      </motion.div>
    );
  }

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl bg-gray-50 text-gray-900 placeholder:text-gray-400 px-4 py-3.5 font-medium outline-none border-2 transition-colors focus:bg-white ${
      hasError ? "border-[var(--error)]" : "border-gray-200 focus:border-[var(--brand)]"
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative bg-white border border-gray-100 rounded-3xl p-6 md:p-10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)]"
    >
      <h3 className="text-gray-900 uppercase text-2xl font-black mb-6">Iscriviti alla lista</h3>

      {/* Honeypot: nascosto agli utenti */}
      <div aria-hidden className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label>
          Lascia vuoto questo campo
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="primi-nome" className="block text-sm font-bold text-gray-900 mb-1.5">Nome *</label>
          <input
            id="primi-nome"
            type="text"
            autoComplete="name"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className={inputClass(!!errors.nome)}
            placeholder="Il tuo nome"
            maxLength={100}
          />
          {errors.nome && <p className="text-[var(--error)] text-sm mt-1.5 font-semibold">{errors.nome}</p>}
        </div>

        <div>
          <label htmlFor="primi-email" className="block text-sm font-bold text-gray-900 mb-1.5">Email *</label>
          <input
            id="primi-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass(!!errors.email)}
            placeholder="nome@email.it"
            maxLength={255}
          />
          {errors.email && <p className="text-[var(--error)] text-sm mt-1.5 font-semibold">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="primi-telefono" className="block text-sm font-bold text-gray-900 mb-1.5">
            Telefono <span className="font-medium text-gray-500">(facoltativo)</span>
          </label>
          <input
            id="primi-telefono"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            className={inputClass(!!errors.telefono)}
            placeholder="333 123 4567"
            maxLength={30}
          />
          {errors.telefono && <p className="text-[var(--error)] text-sm mt-1.5 font-semibold">{errors.telefono}</p>}
        </div>

        <div>
          <label className="flex items-start gap-3 cursor-pointer text-sm text-gray-600">
            <input
              type="checkbox"
              checked={consenso}
              onChange={(e) => setConsenso(e.target.checked)}
              className="mt-0.5 w-5 h-5 shrink-0 accent-[var(--brand)] cursor-pointer"
              aria-invalid={!!errors.consenso}
            />
            <span>
              Ho letto l&apos;
              <Link href="/privacy" target="_blank" className="underline underline-offset-2 decoration-[var(--brand)] decoration-2 font-semibold text-gray-900">
                informativa privacy
              </Link>{" "}
              e acconsento al trattamento dei miei dati per essere ricontattato da 24FIT sull&apos;apertura
              del club. *
            </span>
          </label>
          {errors.consenso && <p className="text-[var(--error)] text-sm mt-1.5 font-semibold">{errors.consenso}</p>}
        </div>
      </div>

      {formError && (
        <p className="mt-4 text-[var(--error)] font-semibold" role="alert">{formError}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-primary w-full mt-6 !px-4 sm:!px-10 !text-[13px] sm:!text-[0.9375rem] !tracking-[0.03em] sm:!tracking-[0.05em] disabled:opacity-70 disabled:cursor-wait"
      >
        {status === "loading" ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Invio in corso...
          </>
        ) : (
          <>
            Entra tra i primi
            <ArrowRight size={18} />
          </>
        )}
      </button>
      <p className="text-xs text-gray-500 mt-4 text-center">Gratis e senza impegno. Niente spam.</p>
    </form>
  );
}

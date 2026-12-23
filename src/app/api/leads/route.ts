import { NextResponse } from "next/server";
import { Resend } from "resend";
import { prisma } from "@/lib/prisma";
import { COMING_SOON_CLUBS } from "@/data/constants";

export const dynamic = "force-dynamic";

const resend = new Resend(process.env.RESEND_API_KEY);
const NOTIFICATION_EMAIL = process.env.LEADS_NOTIFICATION_EMAIL || "info@24fit.it";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\x00-\x1f\x7f]/g, " ").trim().slice(0, max);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function badRequest(error: string, field?: string) {
  return NextResponse.json({ success: false, error, field }, { status: 400 });
}

// POST /api/leads — iscrizione alla lista Founder di una sede in arrivo
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return badRequest("Richiesta non valida");
  }

  // Honeypot anti-spam: campo nascosto che una persona non compila.
  // Rispondiamo OK senza salvare nulla.
  if (clean(body.website, 200)) {
    return NextResponse.json({ success: true });
  }

  const nome = clean(body.nome, 100);
  const email = clean(body.email, 255).toLowerCase();
  const telefonoRaw = clean(body.telefono, 30);
  const sedeRaw = clean(body.sede, 50).toLowerCase() || "viadana";
  const fonte = clean(body.fonte, 255) || null;

  if (nome.length < 2) {
    return badRequest("Inserisci il tuo nome", "nome");
  }
  if (!EMAIL_RE.test(email)) {
    return badRequest("Inserisci un'email valida", "email");
  }

  let telefono: string | null = null;
  if (telefonoRaw) {
    const normalized = telefonoRaw.replace(/[\s.\-()/]/g, "");
    if (!/^\+?\d{6,15}$/.test(normalized)) {
      return badRequest("Il numero di telefono non sembra valido", "telefono");
    }
    telefono = normalized.slice(0, 20);
  }

  if (body.consenso !== true) {
    return badRequest("Per entrare nella lista devi accettare l'informativa privacy", "consenso");
  }

  const sede = COMING_SOON_CLUBS.find((c) => c.slug === sedeRaw);
  if (!sede) {
    return badRequest("Sede non valida", "sede");
  }

  // Salvataggio (dedup per email + sede: se è già in lista rispondiamo OK)
  let saved = false;
  try {
    const existing = await prisma.leads.findUnique({
      where: { email_sede: { email, sede: sede.slug } },
      select: { id: true },
    });
    if (existing) {
      return NextResponse.json({ success: true });
    }
    await prisma.leads.create({
      data: { nome, email, telefono, sede: sede.slug, fonte, consenso: true },
    });
    saved = true;
  } catch (error) {
    // Iscrizione concorrente con la stessa email: già in lista
    if ((error as { code?: string })?.code === "P2002") {
      return NextResponse.json({ success: true });
    }
    console.error("[LEADS] Errore salvataggio DB:", error);
  }

  // Notifica al team: parte anche se il DB non risponde, così il contatto non va perso
  let notified = false;
  try {
    const dataOra = new Date().toLocaleString("it-IT", {
      timeZone: "Europe/Rome",
      dateStyle: "full",
      timeStyle: "short",
    });
    const { error } = await resend.emails.send({
      from: "24FIT <noreply@24fit.it>",
      to: NOTIFICATION_EMAIL,
      replyTo: email,
      subject: `Nuovo iscritto lista Founder ${sede.city} - ${nome}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #FFCF02;">Nuovo iscritto alla lista Founder · ${escapeHtml(sede.name)}</h2>
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Nome:</strong> ${escapeHtml(nome)}</p>
            <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
            <p><strong>Telefono:</strong> ${telefono ? `<a href="tel:${escapeHtml(telefono)}">${escapeHtml(telefono)}</a>` : "—"}</p>
            <p><strong>Sede:</strong> ${escapeHtml(sede.slug)}</p>
            <p><strong>Fonte:</strong> ${fonte ? escapeHtml(fonte) : "—"}</p>
            <p><strong>Consenso privacy:</strong> sì</p>
          </div>
          <p style="color: #666; font-size: 14px;">Data iscrizione: ${dataOra}</p>
          ${saved ? "" : '<p style="color: #c00; font-size: 14px;"><strong>Attenzione:</strong> il contatto NON è stato salvato nel database. Conserva questa email.</p>'}
        </div>
      `,
    });
    if (error) {
      console.error("[LEADS] Errore invio notifica:", error);
    } else {
      notified = true;
    }
  } catch (error) {
    console.error("[LEADS] Errore invio notifica:", error);
  }

  if (!saved && !notified) {
    return NextResponse.json(
      { success: false, error: "Qualcosa è andato storto. Riprova tra qualche minuto." },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true });
}

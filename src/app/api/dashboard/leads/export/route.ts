import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyAdminToken } from '@/lib/auth';

export const dynamic = 'force-dynamic';

// BOM per far leggere correttamente gli accenti a Excel
const BOM = String.fromCharCode(0xfeff);

// GET /api/dashboard/leads/export?sede=viadana — esporta i lead in CSV
export async function GET(request: NextRequest) {
  const auth = await verifyAdminToken(request);
  if (!auth) {
    return NextResponse.json(
      { success: false, message: 'Non autorizzato' },
      { status: 401 }
    );
  }

  try {
    const url = new URL(request.url);
    const sede = url.searchParams.get('sede')?.trim().toLowerCase() || null;

    const leads = await prisma.leads.findMany({
      where: sede ? { sede } : {},
      orderBy: { created_at: 'asc' },
    });

    const headers = ['ID', 'Nome', 'Email', 'Telefono', 'Sede', 'Fonte', 'Consenso Privacy', 'Data Iscrizione'];

    const escapeCSV = (value: string | number | null | undefined) => {
      if (value === null || value === undefined) return '';
      let str = String(value);
      // Evita che i fogli di calcolo interpretino il valore come formula
      if (/^[=@\t\r]/.test(str)) str = `'${str}`;
      if (/[",;\n\r]/.test(str)) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };

    const formatDateTime = (date: Date) =>
      new Date(date).toLocaleString('it-IT', {
        timeZone: 'Europe/Rome',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });

    const rows = leads.map((lead) => [
      lead.id,
      escapeCSV(lead.nome),
      escapeCSV(lead.email),
      escapeCSV(lead.telefono),
      escapeCSV(lead.sede),
      escapeCSV(lead.fonte),
      lead.consenso ? 'Si' : 'No',
      escapeCSV(formatDateTime(lead.created_at)),
    ]);

    const csv = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');

    const today = new Date().toISOString().split('T')[0];
    const filename = `lead_${sede || 'tutte'}_${today}.csv`.replace(/[^a-z0-9_.-]/gi, '_');

    return new NextResponse(BOM + csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('[LEADS EXPORT] Error:', error);
    return NextResponse.json(
      { success: false, message: "Errore nell'esportazione" },
      { status: 500 }
    );
  }
}

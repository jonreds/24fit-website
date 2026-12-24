import { notFound } from "next/navigation";
import { Metadata } from "next";
import { fetchClubBySlug, getClubSlugs } from "@/lib/api";
import { ClubDetail } from "@/components/sections/ClubDetail";
import { ComingSoonClub } from "@/components/sections/ComingSoonClub";

interface ClubPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getClubSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: ClubPageProps): Promise<Metadata> {
  const { slug } = await params;
  const club = await fetchClubBySlug(slug);

  if (!club) {
    return {
      title: "Club non trovato",
    };
  }

  if (club.comingSoon) {
    const title = `${club.name} — Prossima apertura ${club.openingYear}`;
    const description = `Nuovo club 24FIT a ${club.city}, aperto 24/7. Lascia il tuo contatto ed entra gratis tra i primi: accesso prioritario e condizioni riservate a chi si iscrive per primo.`;
    const url = `https://24fit.it/palestre/${club.slug}`;
    return {
      title: { absolute: title },
      description,
      alternates: { canonical: url },
      openGraph: {
        type: "website",
        locale: "it_IT",
        siteName: "24FIT",
        url,
        title,
        description,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
      },
    };
  }

  return {
    title: club.name,
    description: `Palestra ${club.name} a ${club.city}. Accesso 24/7, attrezzature all'avanguardia. ${club.fullAddress}`,
  };
}

export default async function ClubPage({ params }: ClubPageProps) {
  const { slug } = await params;
  const club = await fetchClubBySlug(slug);

  if (!club) {
    notFound();
  }

  if (club.comingSoon) {
    return <ComingSoonClub club={club} />;
  }

  return <ClubDetail club={club} />;
}

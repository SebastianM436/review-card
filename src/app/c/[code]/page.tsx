import { notFound } from "next/navigation";
import Journey from "@/components/journey/Journey";
import { createClient } from "@/lib/supabase/server";

type CardPageProps = {
  params: Promise<{
    code: string;
  }>;
};

export default async function CardPage({
  params,
}: CardPageProps) {
  const { code } = await params;
  const supabase = await createClient();

  const { data: card, error } = await supabase
    .from("cards")
    .select(`
      id,
      name,
      public_code,
      is_active,
      businesses (
        id,
        name,
        logo_url,
        primary_color,
        welcome_message,
        google_review_url,
        instagram_username,
        is_active
      )
    `)
    .eq("public_code", code)
    .eq("is_active", true)
    .single();

  if (error || !card) {
    notFound();
  }

  const businessData = Array.isArray(card.businesses)
    ? card.businesses[0]
    : card.businesses;

  if (!businessData || !businessData.is_active) {
    notFound();
  }

  return (
    <Journey
      business={{
        id: businessData.id,
        name: businessData.name,
        logoUrl: businessData.logo_url,
        primaryColor: businessData.primary_color,
        welcomeMessage: businessData.welcome_message,
        googleReviewUrl: businessData.google_review_url,
        instagramUsername: businessData.instagram_username,
      }}
      card={{
        id: card.id,
        publicCode: card.public_code,
        name: card.name,
      }}
    />
  );
}
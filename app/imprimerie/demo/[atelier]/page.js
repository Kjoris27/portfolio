import { notFound } from "next/navigation";
import { studios } from "../../catalog";
import QuoteStudio from "../../quote-studio";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(studios).map((atelier) => ({ atelier }));
}
export async function generateMetadata({ params }) {
  const studio = studios[(await params).atelier];
  return {
    title: studio ? `Papier · Proposition pour ${studio.name}` : "Papier",
  };
}
export default async function Demo({ params }) {
  const studio = studios[(await params).atelier];
  if (!studio) notFound();
  return <QuoteStudio studio={studio} />;
}

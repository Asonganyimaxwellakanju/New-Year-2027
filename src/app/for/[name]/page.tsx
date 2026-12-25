import type { Metadata } from "next";
import { SurpriseExperience } from "@/components/SurpriseExperience";
import { preview } from "@/lib/content";
import { pathToName } from "@/lib/recipient";

interface Props {
  params: Promise<{ name: string }>;
}

/** Puts the person's name on the card WhatsApp shows with the link. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const title = preview.title(pathToName((await params).name));
  const { description } = preview;
  const images = ["/opengraph-image.png"];
  return {
    title,
    openGraph: { title, description, type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
    robots: { index: false, follow: false },
  };
}

export default async function PersonalPage({ params }: Props) {
  return <SurpriseExperience recipient={pathToName((await params).name)} />;
}

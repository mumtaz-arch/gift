import { notFound } from "next/navigation";
import { getTemplateBySlug, TEMPLATES } from "@/data/templates";
import { GiftCreatorClient } from "@/components/GiftCreatorClient";

export function generateStaticParams() {
  return TEMPLATES.map((t) => ({ slug: t.slug }));
}

export default async function CreateGiftPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);

  if (!template) {
    notFound();
  }

  return <GiftCreatorClient template={template} />;
}

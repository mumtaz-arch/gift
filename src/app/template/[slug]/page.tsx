import { notFound } from "next/navigation";
import { getTemplateBySlug, TEMPLATES } from "@/data/templates";
import { TopBanner } from "@/components/TopBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TemplateDetailClient } from "@/components/TemplateDetailClient";

export function generateStaticParams() {
  return TEMPLATES.map((t) => ({ slug: t.slug }));
}

export default async function TemplateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);

  if (!template) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <TopBanner />
      <Navbar showBackLink />
      <TemplateDetailClient template={template} />
      <Footer />
    </div>
  );
}

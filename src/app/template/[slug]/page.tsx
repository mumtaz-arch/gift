import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getTemplateBySlug, TEMPLATES } from "@/data/templates";
import { TopBanner } from "@/components/TopBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TemplateDetailClient } from "@/components/TemplateDetailClient";

export function generateStaticParams() {
  return TEMPLATES.map((t) => ({ slug: t.slug }));
}

async function TemplateDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);

  if (!template) {
    notFound();
  }

  return <TemplateDetailClient template={template} />;
}

export default function TemplateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <TopBanner />
      <Navbar showBackLink />
      <Suspense
        fallback={
          <div className="flex flex-1 items-center justify-center py-24 text-sm font-bold text-plum/60">
            Memuat template...
          </div>
        }
      >
        <TemplateDetailContent params={params} />
      </Suspense>
      <Footer />
    </div>
  );
}

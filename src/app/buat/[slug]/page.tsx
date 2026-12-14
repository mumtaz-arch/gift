import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getTemplateBySlug, TEMPLATES } from "@/data/templates";
import { GiftCreatorClient } from "@/components/GiftCreatorClient";

export function generateStaticParams() {
  return TEMPLATES.map((t) => ({ slug: t.slug }));
}

async function CreateGiftContent({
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

export default function CreateGiftPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-sm font-bold text-plum/60">
          Menyiapkan editor kado...
        </div>
      }
    >
      <CreateGiftContent params={params} />
    </Suspense>
  );
}

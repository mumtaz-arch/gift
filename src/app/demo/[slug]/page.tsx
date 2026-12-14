import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTemplateBySlug, TEMPLATES } from "@/data/templates";
import { createDefaultDraft } from "@/lib/gift-storage";
import { InteractiveGiftExperience } from "@/components/InteractiveGiftExperience";

export function generateStaticParams() {
  return TEMPLATES.map((t) => ({ slug: t.slug }));
}

async function DemoContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);

  if (!template) {
    notFound();
  }

  const demoGift = createDefaultDraft(template.slug, template.title.id);

  return (
    <div className="relative min-h-screen w-full">
      <div className="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/20 bg-plum/85 px-3 py-1.5 text-white backdrop-blur-md shadow-xl">
        <Link
          href={`/template/${template.slug}`}
          className="rounded-full px-3 py-1 text-xs font-bold text-white/80 hover:text-white"
        >
          ← Kembali
        </Link>
        <span className="h-4 w-px bg-white/20" />
        <Link
          href={`/buat/${template.slug}`}
          className="rounded-full bg-[#ffd978] px-3.5 py-1 font-display text-xs font-black text-plum hover:brightness-95"
        >
          Buat versi kamu →
        </Link>
      </div>

      <InteractiveGiftExperience
        gift={demoGift}
        template={template}
        fullScreen
      />
    </div>
  );
}

export default function DemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#2b1d52] text-sm font-bold text-[#ffd978]">
          Memuat demo...
        </div>
      }
    >
      <DemoContent params={params} />
    </Suspense>
  );
}

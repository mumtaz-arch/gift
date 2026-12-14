import { Suspense } from "react";
import { GiftOpenerClient } from "@/components/GiftOpenerClient";

async function GiftOpenerResolver({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <GiftOpenerClient slug={slug} />;
}

export default function GiftOpenerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#2b1d52] text-sm font-bold text-[#ffd978]">
          Menyiapkan kadomu...
        </div>
      }
    >
      <GiftOpenerResolver params={params} />
    </Suspense>
  );
}

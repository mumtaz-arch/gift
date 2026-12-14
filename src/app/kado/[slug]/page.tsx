import { GiftOpenerClient } from "@/components/GiftOpenerClient";

export default async function GiftOpenerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <GiftOpenerClient slug={slug} />;
}

import { TopBanner } from "@/components/TopBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MyGiftsClient } from "@/components/MyGiftsClient";

export default function MyGiftsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <TopBanner />
      <Navbar showBackLink />
      <MyGiftsClient />
      <Footer />
    </div>
  );
}

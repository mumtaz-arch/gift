import { TopBanner } from "@/components/TopBanner";
import { Navbar } from "@/components/Navbar";
import { HomeClient } from "@/components/HomeClient";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <TopBanner />
      <Navbar />
      <HomeClient />
      <Footer />
    </div>
  );
}

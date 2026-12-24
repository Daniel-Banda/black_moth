
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ClientLogos } from "@/components/ClientLogos";
import { SelectedWork } from "@/components/SelectedWork";
import { PhotographyPortfolio } from "@/components/PhotographyPortfolio";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#10110F] text-[#DDD8CA]">
      <Navbar />
      <Hero />
      <ClientLogos />
      <SelectedWork />
      <PhotographyPortfolio />
      <Footer />
    </main>
  );
}

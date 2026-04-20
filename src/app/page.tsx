import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhyPrePlan from "@/components/WhyPrePlan";
import GuideSection from "@/components/GuideSection";
import LocationsSection from "@/components/LocationsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f3efeb]">
      <Header />
      <Hero />
      <WhyPrePlan />
      <GuideSection />
      <LocationsSection />
      <Footer />
    </main>
  );
}

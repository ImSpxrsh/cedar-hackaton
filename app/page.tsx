import Hero from "@/components/Hero";
import Mirror from "@/components/Mirror";
import WhyItMatters from "@/components/WhyItMatters";
import HowItWorks from "@/components/HowItWorks";
import Research from "@/components/Research";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-base">
      <Hero />
      <Mirror />
      <WhyItMatters />
      <HowItWorks />
      <Research />
      <Footer />
    </main>
  );
}

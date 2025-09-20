import Academy from "@/components/landing-page/academy";
import Features from "@/components/landing-page/features";
import Footer from "@/components/landing-page/footer";
import Header from "@/components/landing-page/header";
import Hero from "@/components/landing-page/hero";
import HowItWorks from "@/components/landing-page/how-it-works";
import Newsletter from "@/components/landing-page/news-letter";

export default function LandingPage() {
  return (
    <main className="bg-[#030013] w-full min-h-screen md:p-10">
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <Academy />
      <Newsletter />
      <Footer />
    </main>
  );
}

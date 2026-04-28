import Hero from "../components/home/Hero";
import QuickActions from "../components/home/QuickActions";
import Announcements from "../components/home/Announcements";
import ServicesSection from "../components/home/ServicesSection";
import Statistics from "../components/home/Statistics";
import LatestNews from "../components/home/LatestNews";
import FAQSection from "../components/home/FAQSection";
import CTABanner from "../components/home/CTABanner";

export default function Home() {
  return (
    <main>
      <Hero />
      <QuickActions />
      <Announcements />
      <ServicesSection />
      <Statistics />
      <LatestNews />
      <FAQSection />
      <CTABanner />
    </main>
  );
}

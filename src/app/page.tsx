import HeroTabs from "./components/HeroTabs";
import DestinationsSection from "./components/DestinationsSection";
import ILGASection from "./components/ILGASection";
import WhyUsSection from "./components/WhyUsSection";
import AdventureSection from "./components/AdventureSection";
import NewsletterAwardsSection from "./components/NewsletterAwardsSection";
import CTAAndFooter from "./components/CTAAndFooter";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div>
          <h1>Your Dream Vacation Awaits</h1>
          <p>Explore the world with us</p>
          <div className="hero-tabs-mt">
            <HeroTabs />
          </div>
        </div>
      </section>
      <DestinationsSection />
      <ILGASection />
      <WhyUsSection />
      <AdventureSection />
      <NewsletterAwardsSection />
      <CTAAndFooter />
    </main>
  );
}


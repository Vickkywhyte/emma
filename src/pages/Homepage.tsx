import HeroSection from "../components/HeroSection";
import IntroStatsSection from "../components/IntroStatsSection";
import OurServicesSection from "../components/OurServicesSection";
import TestimonialCarousel from "../components/TestimonialCarousel";
import TradeRoutesMap from "../components/TradeRoutesMap";

const Homepage = () => {
  return (
    <div>
      <HeroSection />
      <TradeRoutesMap />
      <IntroStatsSection />
      <OurServicesSection />
      <TestimonialCarousel />
    </div>
  );
};

export default Homepage;

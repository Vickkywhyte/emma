import { motion } from "framer-motion";
import { Button } from "./ui/Button";
import TradeAtmosphere from "./TradeAtmosphere";

const HeroSection = () => {
  return (
    <div className="relative w-full min-h-screen overflow-hidden flex items-center justify-center py-16 sm:py-20 md:py-0">
      {/* Background layer — Ken Burns animated */}
      <div
        aria-hidden="true"
        className="
          absolute inset-0
          hero-ken-burns
          bg-cover bg-center
          bg-[url('/images/HeroMobil2.webp')]
          sm:bg-[url('/images/HeroTab.png')]
          lg:bg-[url('/images/HeroDesk.png')]
        "
        style={{ zIndex: 0 }}
      />

      {/* Warm dark overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/35"
        style={{ zIndex: 1 }}
      />

      {/* Warm particle atmosphere */}
      <TradeAtmosphere />

      {/* Hero content */}
      <div
        className="relative flex flex-col items-center px-6 sm:px-8 md:px-10 sm:mt-16 md:mt-20 text-center"
        style={{ zIndex: 3 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="w-full"
        >
          <h1
            className="
              font-libre text-slate-100
              text-[28px] sm:text-[36px] md:text-[44px]
              font-bold leading-tight tracking-tight mb-6
            "
          >
            <span className="block">
              Where Global{" "}
              <span className="text-[#fef5d5] font-extrabold">Innovations</span>
            </span>
            <span className="block">
              and{" "}
              <span className="text-[#fef5d5] font-extrabold">Opportunities</span>{" "}
              Meet
            </span>
            <span className="block mt-2 text-slate-200">
              African Excellence
            </span>
          </h1>

          <p
            className="
              text-[#fef5d5]/90
              font-inter
              text-base sm:text-lg md:text-xl
              font-medium
              max-w-[20rem] sm:max-w-md mx-auto
              leading-relaxed sm:leading-normal
              mb-8 sm:mb-10
            "
          >
            We help businesses across continents discover new markets, forge
            partnerships, and grow sustainably.
          </p>

          <Button />
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;

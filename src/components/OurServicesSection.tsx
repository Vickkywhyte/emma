import { motion } from "framer-motion";
import { serviceImages } from "../data/image";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Documentation & Licensing",
    description: "Certificates, Permits, Customs.",
    image: serviceImages.Envelope,
  },
  {
    title: "Logistics Coordination",
    description: "Cold chain, last mile, intermodal.",
    image: serviceImages.Logistics,
  },
  {
    title: "Cultural & Market Advisory",
    description: "B2B etiquette, pricing norms, etc.",
    image: serviceImages.PeopleTalking,
  },
  {
    title: "Export Readiness Support",
    description:
      "Training, packaging guidance, and regulatory compliance help to prepare you for international trade.",
    image: serviceImages.Export,
  },
];

const OurServicesSection = () => {
  return (
    <section
      className="relative py-16 px-6 md:px-12 lg:px-16 text-center overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #fdf9f4 0%, #f5ebda 55%, #faf6f0 100%)",
      }}
    >
      {/* Decorative ambient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-72 h-72 rounded-full opacity-30"
        style={{ background: "radial-gradient(circle, #e8c87a 0%, transparent 70%)", filter: "blur(50px)", transform: "translate(30%, -20%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #d4a373 0%, transparent 70%)", filter: "blur(60px)", transform: "translate(-25%, 25%)" }}
      />

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true }}
        className="relative text-3xl font-semibold text-[#4e3629] mb-2"
      >
        Our Services
      </motion.h2>
      <p className="text-[#7a5c49] italic text-sm md:text-base mb-10">
        "Trade is just the beginning"
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto text-primary relative">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="glass-card rounded-xl overflow-hidden flex flex-col"
            style={{ willChange: "transform" }}
          >
            <div className="aspect-video h-32 overflow-hidden">
              <img
                src={service.image}
                alt={service.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            <div className="flex-col text-center flex-grow mx-0 px-3 pt-3">
              <h3 className="text-base md:text-lg font-semibold mb-1 text-[#4e3629]">
                {service.title}
              </h3>
              <p className="text-xs md:text-sm line-clamp-3 text-[#5e4336]">
                {service.description}
              </p>
            </div>

            <div className="px-4 pb-3 pt-2">
              <Link
                to="/services"
                className="text-xs font-medium text-[#876e4B] hover:text-[#b48650] transition-colors"
              >
                Learn more →
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      <Link to="/services">
        <div className="mt-10">
          <button className="px-5 py-2.5 text-xs md:text-sm rounded-full bg-secondary text-primary font-medium hover:bg-[#f0d8c7] transition-colors border border-transparent hover:border-[#f4e9dc] shadow-xl">
            View All Services
          </button>
        </div>
      </Link>
    </section>
  );
};

export default OurServicesSection;

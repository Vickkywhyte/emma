import { motion } from "framer-motion";
import { Button } from "./ui/Button";
import {
  FiGlobe,
  FiTruck,
  FiClipboard,
  FiBarChart2,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";

const ServicesSection = () => {
  const services = [
    {
      icon: <FiGlobe className="text-3xl text-[#876e4B]" />,
      title: "Trade Facilitation",
      description:
        "Export & import support, market entry guidance, and partnership connections",
    },
    {
      icon: <FiTruck className="text-3xl text-[#876e4B]" />,
      title: "Logistics & Supply Chain",
      description:
        "Shipping, customs, warehousing, and distribution management",
    },
    {
      icon: <FiClipboard className="text-3xl text-[#876e4B]" />,
      title: "Compliance & Regulatory Guidance",
      description:
        "Import/export regulations, certifications, and risk management",
    },
    {
      icon: <FiBarChart2 className="text-3xl text-[#876e4B]" />,
      title: "Market Access & Business Development",
      description: "Market research, buyer engagement, and strategic planning",
    },
    {
      icon: <FiTrendingUp className="text-3xl text-[#876e4B]" />,
      title: "Trade Advisory & Strategy",
      description:
        "Strategy development, operational optimization, and sustainable growth",
    },
    {
      icon: <FiUsers className="text-3xl text-[#876e4B]" />,
      title: "Investment & Partnership Facilitation",
      description:
        "Investment opportunities, joint ventures, and market expansion",
    },
  ];

  return (
    <section
      className="relative py-24 px-6 md:px-12 lg:px-24 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #fdf9f3 0%, #f0e6d0 50%, #faf7f2 100%)",
      }}
    >
      {/* Decorative ambient blobs for glassmorphic effect */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-80 h-80 rounded-full opacity-35"
        style={{ background: "radial-gradient(circle, #e8c87a 0%, transparent 70%)", filter: "blur(55px)", transform: "translate(-25%, -25%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-25"
        style={{ background: "radial-gradient(circle, #d4a373 0%, transparent 70%)", filter: "blur(65px)", transform: "translate(25%, 25%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 w-72 h-72 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #c9a46a 0%, transparent 70%)", filter: "blur(50px)", transform: "translate(-50%, -50%)" }}
      />

      <div className="max-w-7xl mx-auto relative">
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#4e3629] mb-3">
            Trade is just the beginning
          </h2>
          <p className="text-[#7a5c49] max-w-3xl mx-auto">
            Our end-to-end services ensure your products move smoothly globally
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="glass-card rounded-xl p-8 border-l-4 border-[#876e4B]"
              style={{ willChange: "transform" }}
            >
              <div className="flex items-start gap-5 mb-4">
                <div className="flex-shrink-0">{service.icon}</div>
                <h3 className="text-xl font-semibold text-[#4e3629]">
                  {service.title}
                </h3>
              </div>
              <p className="text-[#5e4336] leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <Button />
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;

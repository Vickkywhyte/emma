import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export const Button = () => {
  return (
    <div className="flex justify-center md:-translate-y-6">
      <Link to="/start-trade-journey">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="
            btn-gold-shimmer
            px-8 py-2.5
            rounded-2xl font-semibold text-lg md:text-base
            shadow-lg hover:shadow-xl
            font-playfair
            border-none outline-none
            transition-shadow duration-300
          "
          style={{ willChange: "transform" }}
        >
          Start your trade Journey
        </motion.button>
      </Link>
    </div>
  );
};

import { motion } from "framer-motion";

function StatsCard({ title, value, color }) {

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`
        rounded-3xl
        p-6
        shadow-xl
        backdrop-blur-lg
        text-white
        ${color}
      `}
    >

      <h3 className="text-lg font-semibold">
        {title}
      </h3>

      <p className="text-4xl font-bold mt-3">
        {value}
      </p>

    </motion.div>
  );
}

export default StatsCard;
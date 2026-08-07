import { motion } from "framer-motion";
import clsx from "clsx";

function Card({
  children,
  className = "",
  hover = true,
}) {
  return (
    <motion.div
      whileHover={
        hover
          ? {
              y: -4,
              scale: 1.01,
            }
          : {}
      }
      transition={{
        duration: 0.2,
      }}
      className={clsx(
        "bg-white rounded-3xl border border-slate-200 shadow-sm",
        "p-6",
        "transition-all",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

export default Card;
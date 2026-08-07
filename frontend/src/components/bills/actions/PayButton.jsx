import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

function PayButton({
  children = "Pay Now",
  disabled = false,
  onClick,
}) {
  return (
    <motion.button
      whileHover={{
        scale: disabled ? 1 : 1.03,
      }}
      whileTap={{
        scale: disabled ? 1 : 0.97,
      }}
      transition={{
        type: "spring",
        stiffness: 250,
        damping: 18,
      }}
      disabled={disabled}
      onClick={onClick}
      className="
        inline-flex
        items-center
        justify-center
        gap-2
        rounded-xl
        bg-indigo-600
        px-5
        py-2.5
        text-sm
        font-semibold
        text-white
        transition-colors
        hover:bg-indigo-700
        disabled:cursor-not-allowed
        disabled:bg-slate-300
      "
    >
      {children}

      <ArrowRight size={16} />
    </motion.button>
  );
}

export default PayButton;
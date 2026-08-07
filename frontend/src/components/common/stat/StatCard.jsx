import { motion } from "framer-motion";
import MiniLineChart from "../chart/MiniLineChart";

function StatCard({
  title,
  value,
  unit,
  subtitle,
  badge,
  icon: Icon,
  iconBg,
  iconColor,
}) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.025,
      }}
      whileTap={{
        scale: 0.99,
      }}
      transition={{
        type: "spring",
        stiffness: 250,
        damping: 18,
      }}
      className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl"
    >
      <div className="flex items-start justify-between">
        <motion.div
          whileHover={{
            rotate: 8,
            scale: 1.08,
          }}
          transition={{
            duration: 0.2,
          }}
          className={`flex h-16 w-16 items-center justify-center rounded-2xl ${iconBg}`}
        >
          <Icon
            size={32}
            className={iconColor}
          />
        </motion.div>

        {badge && (
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-green-700">
            {badge}
          </span>
        )}
      </div>

      <div className="mt-7">
        <p className="text-lg text-slate-500">
          {title}
        </p>

        <div className="mt-2 flex items-end gap-2">
          <h2
            className={`text-5xl font-bold tracking-tight ${
              value === "—"
                ? "text-slate-400"
                : "text-slate-900"
            }`}
          >
            {typeof value === "number"
              ? value.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })
              : value}
          </h2>

          {unit && (
            <span className="mb-1 text-lg text-slate-500">
              {unit}
            </span>
          )}
        </div>

        <div className="mt-3">
          <p className="text-sm font-medium text-slate-500">
            {subtitle}
          </p>

          <MiniLineChart />
        </div>
      </div>
    </motion.div>
  );
}

export default StatCard;
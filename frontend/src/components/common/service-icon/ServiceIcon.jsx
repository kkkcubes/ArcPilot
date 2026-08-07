import {
  Wifi,
  Cloud,
  House,
  Dumbbell,
  Palette,
  Briefcase,
  Shield,
  Smartphone,
  Droplets,
  Zap,
  CircleDollarSign,
} from "lucide-react";

const ICONS = {
  internet: {
    icon: Wifi,
    bg: "bg-blue-100",
    color: "text-blue-600",
  },

  cloud: {
    icon: Cloud,
    bg: "bg-orange-100",
    color: "text-orange-600",
  },

  gym: {
    icon: Dumbbell,
    bg: "bg-green-100",
    color: "text-green-600",
  },

  rent: {
    icon: House,
    bg: "bg-violet-100",
    color: "text-violet-600",
  },

  design: {
    icon: Palette,
    bg: "bg-red-100",
    color: "text-red-600",
  },

  office: {
    icon: Briefcase,
    bg: "bg-indigo-100",
    color: "text-indigo-600",
  },

  insurance: {
    icon: Shield,
    bg: "bg-emerald-100",
    color: "text-emerald-600",
  },

  phone: {
    icon: Smartphone,
    bg: "bg-sky-100",
    color: "text-sky-600",
  },

  water: {
    icon: Droplets,
    bg: "bg-cyan-100",
    color: "text-cyan-600",
  },

  electricity: {
    icon: Zap,
    bg: "bg-yellow-100",
    color: "text-yellow-600",
  },

  default: {
    icon: CircleDollarSign,
    bg: "bg-slate-100",
    color: "text-slate-600",
  },
};

function ServiceIcon({ category = "default", size = 22 }) {
  const item = ICONS[category] || ICONS.default;

  const Icon = item.icon;

  return (
    <div
      className={`
        h-14
        w-14
        rounded-2xl
        flex
        items-center
        justify-center
        ${item.bg}
      `}
    >
      <Icon
        size={size}
        className={item.color}
        strokeWidth={2.2}
      />
    </div>
  );
}

export default ServiceIcon;
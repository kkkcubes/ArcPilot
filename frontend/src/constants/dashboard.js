import {
  Wallet,
  ShieldCheck,
  Bot,
  Activity,
} from "lucide-react";

export const dashboardStats = [
  {
    id: 1,
    title: "Wallet Balance",
    value: 1250,
    unit: "USDC",
    subtitle: "+4.8% this week",
    badge: "Live",
    icon: Wallet,
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-600",
  },

  {
    id: 2,
    title: "Reserve",
    value: 100,
    unit: "USDC",
    subtitle: "Protected",
    badge: "Safe",
    icon: ShieldCheck,
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
  },

  {
    id: 3,
    title: "AI Agent",
    value: "ON",
    subtitle: "Monitoring bills",
    badge: "Running",
    icon: Bot,
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600",
  },

  {
    id: 4,
    title: "Network",
    value: "Arc",
    subtitle: "Connected",
    badge: "Healthy",
    icon: Activity,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
];
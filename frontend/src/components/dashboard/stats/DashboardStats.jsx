import {
  Wallet,
  ShieldCheck,
  Bot,
  Activity,
} from "lucide-react";

import StatCard from "../../common/stat/StatCard";

function DashboardStats({
  dashboard,
  loading,
}) {
  if (loading) {
  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
      {[1, 2, 3, 4].map((item) => (
        <div
          key={item}
          className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
        >
          {/* Icon */}
          <div className="flex items-start justify-between">
            <div className="h-16 w-16 animate-pulse rounded-2xl bg-slate-200" />

            <div className="h-7 w-16 animate-pulse rounded-full bg-slate-200" />
          </div>

          {/* Title */}
          <div className="mt-7 h-5 w-28 animate-pulse rounded bg-slate-200" />

          {/* Value */}
          <div className="mt-4 h-12 w-32 animate-pulse rounded bg-slate-200" />

          {/* Subtitle */}
          <div className="mt-4 h-4 w-40 animate-pulse rounded bg-slate-200" />

          {/* Mini chart */}
          <div className="mt-6 h-12 animate-pulse rounded-xl bg-slate-200" />
        </div>
      ))}
    </section>
  );
}

  const stats = [
  {
    id: 1,
    title: "Wallet Balance",
    value:
      dashboard.walletBalance != null
        ? dashboard.walletBalance
        : "—",
    unit:
      dashboard.walletBalance != null
        ? "USDC"
        : "",
    subtitle:
      dashboard.walletBalance != null
        ? "Live wallet balance"
        : "No wallet connected",
    badge:
      dashboard.walletBalance != null
        ? "Live"
        : "Disconnected",
    icon: Wallet,
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-600",
  },
    {
  id: 2,
  title: "Reserve",
  value:
    dashboard.walletBalance != null
      ? dashboard.reserveBalance
      : "Unavailable",
  unit:
    dashboard.walletBalance != null
      ? "USDC"
      : "",
  subtitle:
    dashboard.walletBalance != null
      ? "Protected"
      : "Reserve unavailable",
  badge:
    dashboard.walletBalance != null
      ? "Safe"
      : "Offline",
  icon: ShieldCheck,
  iconBg: "bg-green-100",
  iconColor: "text-green-600",
},
  {
    id: 3,
    title: "AI Agent",
    value:
      dashboard.walletBalance != null
        ? dashboard.aiStatus
        : "Waiting",
    subtitle:
      dashboard.walletBalance != null
        ? "Monitoring bills"
        : "Connect wallet",
    badge:
      dashboard.walletBalance != null
        ? "Running"
        : "Idle",
    icon: Bot,
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600",
  },
  {
    id: 4,
    title: "Network",
    value:
      dashboard.walletBalance != null
        ? dashboard.network
        : "Not Connected",
    subtitle:
      dashboard.walletBalance != null
        ? "Connected"
        : "Offline",
    badge:
      dashboard.walletBalance != null
        ? "Healthy"
        : "Disconnected",
    icon: Activity,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
];

  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <StatCard
          key={stat.id}
          {...stat}
        />
      ))}
    </section>
  );
}

export default DashboardStats;
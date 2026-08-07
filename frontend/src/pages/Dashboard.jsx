import { motion } from "framer-motion";

import DashboardStats from "../components/dashboard/stats/DashboardStats";
import UpcomingBills from "../components/dashboard/upcoming/UpcomingBills";
import RecommendationCard from "../components/dashboard/recommendation/RecommendationCard";
import RecentPayments from "../components/dashboard/payments/RecentPayments";

import useDashboard from "../hooks/useDashboard";

function Dashboard() {
  const {
    dashboard,
    loading,
    refreshDashboard,
  } = useDashboard();

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.3,
        ease: "easeOut",
      }}
      className="space-y-8"
    >
      <DashboardStats
        dashboard={dashboard}
        loading={loading}
        refreshDashboard={refreshDashboard}
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <UpcomingBills dashboard={dashboard} />

        <RecommendationCard />

        <RecentPayments />
      </div>
    </motion.div>
  );
}

export default Dashboard;
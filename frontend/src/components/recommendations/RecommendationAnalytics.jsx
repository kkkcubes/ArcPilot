import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { motion } from "framer-motion";

function RecommendationAnalytics({
  analytics,
  loading,
}) {
  if (loading) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        Loading analytics...
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        No analytics available.
      </div>
    );
  }

  const actionData = [
    {
      action: "PAY",
      value: analytics.payRecommendations,
    },
    {
      action: "DELAY",
      value: analytics.delayRecommendations,
    },
    {
      action: "SCHEDULE",
      value: analytics.scheduleRecommendations,
    },
  ];

  const priorityData = [
    {
      name: "HIGH",
      value: analytics.highPriority,
    },
    {
      name: "MEDIUM",
      value: analytics.mediumPriority,
    },
    {
      name: "LOW",
      value: analytics.lowPriority,
    },
  ];

  const COLORS = [
    "#ef4444",
    "#f59e0b",
    "#22c55e",
  ];

  const approvalData = [
    {
      status: "Approved",
      value: analytics.approvedRecommendations,
    },
    {
      status: "Pending",
      value: analytics.pendingRecommendations,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.4,
        ease: "easeOut",
      }}
      className="rounded-2xl bg-white p-6 shadow-sm"
    >
      <h2 className="mb-6 text-xl font-bold">
        📊 Recommendation Analytics
      </h2>

      <div className="grid gap-8 lg:grid-cols-3">

        {/* Action Chart */}
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={actionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="action" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="value"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Approval Chart */}
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={approvalData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="status" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="value"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Priority Pie Chart */}
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={priorityData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
              >
                {priorityData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[index]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>
    </motion.div>
  );
}

export default RecommendationAnalytics;
import {
  Wallet,
  Bot,
  Bell,
  Info,
  Shield,
  CheckCircle,
} from "lucide-react";
import { motion } from "framer-motion";

function Settings() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-4xl font-bold">
          Settings
        </h1>

        <p className="mt-2 text-slate-500">
          Manage your ArcPilot preferences and treasury configuration.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">

        {/* Profile */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="mb-5 flex items-center gap-3">

            <Wallet className="text-indigo-600" />

            <h2 className="text-xl font-semibold">
              Wallet
            </h2>

          </div>

          <div className="space-y-4">

            <div className="flex justify-between">
              <span className="text-slate-500">
                Connected Wallet
              </span>

              <span className="font-medium">
                0x7b09...de5c
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">
                Network
              </span>

              <span className="font-medium">
                Arc Testnet
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">
                Status
              </span>

              <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                Connected
              </span>
            </div>

          </div>

        </div>

        {/* AI Settings */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="mb-5 flex items-center gap-3">

            <Bot className="text-indigo-600" />

            <h2 className="text-xl font-semibold">
              AI Settings
            </h2>

          </div>

          <div className="space-y-4">

            <div className="flex justify-between">
              <span className="text-slate-500">
                AI Model
              </span>

              <span className="font-medium">
                ArcPilot Default
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">
                Confidence Threshold
              </span>

              <span className="font-medium">
                80%
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">
                Auto Analyze Bills
              </span>

              <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                Enabled
              </span>
            </div>

          </div>

        </div>

        {/* Notifications */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="mb-5 flex items-center gap-3">

            <Bell className="text-indigo-600" />

            <h2 className="text-xl font-semibold">
              Notifications
            </h2>

          </div>

          <div className="space-y-4">

            <div className="flex items-center gap-3">

              <CheckCircle
                size={18}
                className="text-green-600"
              />

              <span>
                Bill Reminders
              </span>

            </div>

            <div className="flex items-center gap-3">

              <CheckCircle
                size={18}
                className="text-green-600"
              />

              <span>
                AI Recommendation Alerts
              </span>

            </div>

            <div className="flex items-center gap-3">

              <CheckCircle
                size={18}
                className="text-green-600"
              />

              <span>
                Payment Confirmation Alerts
              </span>

            </div>

          </div>

        </div>

        {/* About */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="mb-5 flex items-center gap-3">

            <Info className="text-indigo-600" />

            <h2 className="text-xl font-semibold">
              About
            </h2>

          </div>

          <div className="space-y-4">

            <div className="flex justify-between">
              <span className="text-slate-500">
                Version
              </span>

              <span className="font-medium">
                ArcPilot v1.0
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">
                Backend
              </span>

              <span className="text-green-600 font-medium">
                Connected
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">
                Frontend
              </span>

              <span className="text-green-600 font-medium">
                Running
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">
                Security
              </span>

              <div className="flex items-center gap-2">

                <Shield
                  size={18}
                  className="text-green-600"
                />

                <span className="font-medium">
                  Secure
                </span>

              </div>
            </div>

          </div>

        </div>

      </div>
    </motion.div>
  );
}

export default Settings;
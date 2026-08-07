import {
  LayoutDashboard,
  Receipt,
  BrainCircuit,
  History,
  MessageSquare,
  Settings,
  LogOut,
  Wallet,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

import { logout } from "../../services/authService";
import { useWallet } from "../../hooks/useWallet";

const menuItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/app",
  },
  {
    name: "Bills",
    icon: Receipt,
    path: "/app/bills",
  },
  {
    name: "AI Recommendations",
    icon: BrainCircuit,
    path: "/app/recommendations",
  },
  {
  name: "AI Assistant",
  icon: MessageSquare,
  path: "/app/chat",
},
  {
    name: "Payment History",
    icon: History,
    path: "/app/history",
  },
];

function Sidebar() {

  const navigate = useNavigate();

  const {
    connected,
    walletAddress,
    disconnectWallet,
  } = useWallet();

  const handleLogout = () => {
    logout();
    disconnectWallet();
    navigate("/login");
  };

  return (
    <aside className="w-64 bg-[#08122E] text-white flex flex-col justify-between">
      <div>
        <div className="p-6">
          <h1 className="text-3xl font-bold">ArcPilot</h1>
          <p className="text-sm text-slate-300 mt-1">
            AI Treasury Agent
          </p>
        </div>

        <nav className="px-3 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? "bg-blue-600"
                      : "hover:bg-slate-800"
                  }`
                }
              >
                <Icon size={20} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="p-4">
        <NavLink
  to="/app/settings"
  className={({ isActive }) =>
    `flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all ${
      isActive
        ? "bg-blue-600"
        : "hover:bg-slate-800"
    }`
  }
>
  <Settings size={20} />
  Settings
</NavLink>

       <button
  onClick={handleLogout}
  className="flex items-center gap-3 w-full px-4 py-3 rounded-xl hover:bg-slate-800"
>
  <LogOut size={20} />
  Logout
</button>

        <div className="mt-6 rounded-xl bg-slate-900 p-4">
          <div className="flex items-center gap-2 mb-3">
            <Wallet size={18} />
            <span className="font-medium">
              Connected Wallet
            </span>
          </div>

          <p className="text-sm">
  {connected
    ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`
    : "No wallet connected"}
</p>

<div
  className={`mt-3 inline-flex rounded-full px-3 py-1 text-sm ${
    connected
      ? "bg-green-500/20 text-green-400"
      : "bg-red-500/20 text-red-400"
  }`}
>
  {connected ? "Connected" : "Not Connected"}
</div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
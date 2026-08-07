import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import dashboardService from "../services/dashboardService";

export default function useDashboard() {
  const [dashboard, setDashboard] = useState({
    totalBills: 0,
    pendingBills: 0,
    paidBills: 0,
    totalPendingAmount: 0,
    totalPaidAmount: 0,
  });

  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      const data = await dashboardService.getDashboard();

      setDashboard(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchDashboard = async () => {
      await loadDashboard();
    };

    fetchDashboard();

    const handlePaymentCompleted = () => {
      loadDashboard();
    };

    const handleWalletConnected = () => {
      loadDashboard();
    };

    const handleWalletDisconnected = () => {
      loadDashboard();
    };

    window.addEventListener(
      "payment-completed",
      handlePaymentCompleted
    );

    window.addEventListener(
      "wallet-connected",
      handleWalletConnected
    );

    window.addEventListener(
      "wallet-disconnected",
      handleWalletDisconnected
    );

    return () => {
      window.removeEventListener(
        "payment-completed",
        handlePaymentCompleted
      );

      window.removeEventListener(
        "wallet-connected",
        handleWalletConnected
      );

      window.removeEventListener(
        "wallet-disconnected",
        handleWalletDisconnected
      );
    };
  }, []);

  return {
    dashboard,
    loading,
    refreshDashboard: loadDashboard,
  };
}
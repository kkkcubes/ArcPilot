import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import historyService from "../services/historyService";

export default function useHistory() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadHistory = useCallback(async () => {
    try {
      setLoading(true);

      const data = await historyService.getAll();

      setPayments(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load payment history");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Initial load
    void loadHistory();

    // Refresh after successful payment
    const handlePaymentCompleted = () => {
      void loadHistory();
    };

    window.addEventListener(
      "payment-completed",
      handlePaymentCompleted
    );

    return () => {
      window.removeEventListener(
        "payment-completed",
        handlePaymentCompleted
      );
    };
  }, [loadHistory]);

  return {
    payments,
    loading,
    refreshHistory: loadHistory,
  };
}
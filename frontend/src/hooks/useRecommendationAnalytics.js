import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import recommendationAnalyticsService from "../services/recommendationAnalyticsService";

export default function useRecommendationAnalytics() {

  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadAnalytics = useCallback(async () => {

    try {

      setLoading(true);

      const data =
        await recommendationAnalyticsService.getAnalytics();

      setAnalytics(data);

    } catch (error) {

      console.error(error);

      toast.error("Failed to load analytics");

    } finally {

      setLoading(false);

    }

  }, []);

  useEffect(() => {

    void loadAnalytics();

  }, [loadAnalytics]);

  return {

    analytics,
    loading,
    refreshAnalytics: loadAnalytics,

  };

}
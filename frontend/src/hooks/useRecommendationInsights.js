import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import recommendationInsightsService from "../services/recommendationInsightsService";

export default function useRecommendationInsights() {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadInsights = useCallback(async () => {
    try {
      setLoading(true);

      const response =
        await recommendationInsightsService.getInsights();

      setInsights(response.summary ?? []);
    } catch (error) {
      console.error(error);

      toast.error("Failed to load AI insights");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadInsights();
  }, [loadInsights]);

  return {
    insights,
    loading,
    refreshInsights: loadInsights,
  };
}
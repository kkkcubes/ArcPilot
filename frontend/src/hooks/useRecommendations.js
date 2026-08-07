import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import recommendationsService from "../services/recommendationsService";

export default function useRecommendations() {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);

  const loadRecommendations = useCallback(async () => {
    try {
      setLoading(true);

      const data = await recommendationsService.getAll();

      setRecommendations(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load recommendations");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadRecommendations();
  }, [loadRecommendations]);

  const approveRecommendation = async (id) => {
    try {
      await recommendationsService.approve(id);

      toast.success("Recommendation approved");

      await loadRecommendations();
    } catch (error) {
      console.error(error);

      toast.error("Failed to approve recommendation");
    }
  };

  const analyzeBills = async () => {
    try {
      setAnalyzing(true);

      await recommendationsService.analyze();

      toast.success("AI recommendations generated");

      await loadRecommendations();
    } catch (error) {
      console.error(error);

      toast.error("Failed to analyze bills");
    } finally {
      setAnalyzing(false);
    }
  };

  const deleteRecommendation = async (id) => {
    try {
      await recommendationsService.delete(id);

      toast.success("Recommendation deleted");

      await loadRecommendations();
    } catch (error) {
      console.error(error);

      toast.error("Failed to delete recommendation");
    }
  };

  return {
    recommendations,
    loading,
    analyzing,
    refreshRecommendations: loadRecommendations,
    analyzeBills,
    approveRecommendation,
    deleteRecommendation,
  };
}
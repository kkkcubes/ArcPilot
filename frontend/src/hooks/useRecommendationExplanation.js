import { useState } from "react";
import toast from "react-hot-toast";
import recommendationExplanationService from "../services/recommendationExplanationService";

export default function useRecommendationExplanation() {

  const [explanation, setExplanation] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadExplanation = async (id) => {

    try {

      setLoading(true);

      const data =
        await recommendationExplanationService.getExplanation(id);

      setExplanation(data);

    } catch (error) {

      console.error(error);

      toast.error("Failed to load explanation");

    } finally {

      setLoading(false);

    }

  };

  return {

    explanation,
    loading,
    loadExplanation,

  };

}
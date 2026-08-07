import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import recommendationForecastService from "../services/recommendationForecastService";

export default function useRecommendationForecast() {

  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadForecast = useCallback(async () => {

    try {

      setLoading(true);

      const data =
        await recommendationForecastService.getForecast();

      setForecast(data);

    } catch (error) {

      console.error(error);

      toast.error("Failed to load wallet forecast");

    } finally {

      setLoading(false);

    }

  }, []);

  useEffect(() => {

    void loadForecast();

  }, [loadForecast]);

  return {

    forecast,
    loading,
    refreshForecast: loadForecast,

  };

}
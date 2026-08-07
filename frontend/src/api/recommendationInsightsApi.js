import api from "./axios";

const recommendationInsightsApi = {
  getInsights() {
    return api.get("/recommendations/insights");
  },
};

export default recommendationInsightsApi;
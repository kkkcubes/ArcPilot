import recommendationInsightsApi from "../api/recommendationInsightsApi";

const recommendationInsightsService = {
  async getInsights() {
    const response =
      await recommendationInsightsApi.getInsights();

    return response.data;
  },
};

export default recommendationInsightsService;
import recommendationAnalyticsApi from "../api/recommendationAnalyticsApi";

const recommendationAnalyticsService = {

  async getAnalytics() {

    const response =
      await recommendationAnalyticsApi.getAnalytics();

    return response.data;
  },

};

export default recommendationAnalyticsService;
import api from "./axios";

const recommendationAnalyticsApi = {

  getAnalytics() {
    return api.get("/recommendations/analytics");
  },

};

export default recommendationAnalyticsApi;
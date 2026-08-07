import recommendationForecastApi from "../api/recommendationForecastApi";

const recommendationForecastService = {

  async getForecast() {

    const response =
      await recommendationForecastApi.getForecast();

    return response.data;
  },

};

export default recommendationForecastService;
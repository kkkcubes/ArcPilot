import api from "./axios";

const recommendationForecastApi = {

  getForecast() {
    return api.get("/recommendations/forecast");
  },

};

export default recommendationForecastApi;
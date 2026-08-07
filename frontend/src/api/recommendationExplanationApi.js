import api from "./axios";

const recommendationExplanationApi = {

  getExplanation(id) {
    return api.get(`/recommendations/${id}/explanation`);
  },

};

export default recommendationExplanationApi;
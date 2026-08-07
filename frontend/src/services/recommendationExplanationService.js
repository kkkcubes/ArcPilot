import recommendationExplanationApi from "../api/recommendationExplanationApi";

const recommendationExplanationService = {

  async getExplanation(id) {

    const response =
      await recommendationExplanationApi.getExplanation(id);

    return response.data;

  },

};

export default recommendationExplanationService;
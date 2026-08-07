import recommendationsApi from "../api/recommendationsApi";

const recommendationsService = {
  async getAll() {
    const response = await recommendationsApi.getAll();
    return response.data;
  },

  async create(recommendation) {
    const response = await recommendationsApi.create(recommendation);
    return response.data;
  },

  async update(id, recommendation) {
    const response = await recommendationsApi.update(
      id,
      recommendation
    );

    return response.data;
  },

  async approve(id) {
    const response =
      await recommendationsApi.approve(id);

    return response.data;
  },

  async analyze() {
  const response =
    await recommendationsApi.analyze();

  return response.data;
},

  async delete(id) {
    await recommendationsApi.delete(id);
  },
};

export default recommendationsService;
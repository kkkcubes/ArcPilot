import historyApi from "../api/historyApi";

const historyService = {
  async getAll() {
    const response = await historyApi.getAll();
    return response.data;
  },
};

export default historyService;
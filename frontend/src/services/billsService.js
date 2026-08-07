import billsApi from "../api/billsApi";

const billsService = {
  async getAll() {
    const response = await billsApi.getAll();
    return response.data;
  },

  async create(bill) {
    const response = await billsApi.create(bill);
    return response.data;
  },

  async update(id, bill) {
    const response = await billsApi.update(id, bill);
    return response.data;
  },

  async delete(id) {
    await billsApi.delete(id);
  },
};

export default billsService;
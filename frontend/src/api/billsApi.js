import api from "./axios";

const billsApi = {
  getAll() {
    return api.get("/bills");
  },

  create(bill) {
    return api.post("/bills", bill);
  },

  update(id, bill) {
    return api.put(`/bills/${id}`, bill);
  },

  delete(id) {
    return api.delete(`/bills/${id}`);
  },
};

export default billsApi;
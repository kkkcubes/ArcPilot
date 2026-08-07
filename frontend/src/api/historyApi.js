import api from "./axios";

const historyApi = {
  getAll() {
    return api.get("/payments");
  },
};

export default historyApi;
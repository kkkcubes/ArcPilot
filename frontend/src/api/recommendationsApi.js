import api from "./axios";

const recommendationsApi = {
  getAll() {
    return api.get("/recommendations");
  },

  create(recommendation) {
    return api.post("/recommendations", recommendation);
  },

  update(id, recommendation) {
    return api.put(`/recommendations/${id}`, recommendation);
  },

  approve(id) {
    return api.post(`/recommendations/${id}/approve`);
  },

  analyze() {
  return api.post("/recommendations/analyze");
},

  delete(id) {
    return api.delete(`/recommendations/${id}`);
  },
};

export default recommendationsApi;
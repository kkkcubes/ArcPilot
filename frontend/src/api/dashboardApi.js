import api from "./axios";

const dashboardApi = {
  getDashboard() {
    return api.get("/dashboard");
  },
};

export default dashboardApi;
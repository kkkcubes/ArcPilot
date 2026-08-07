import api from "../api/axios";

const groqService = {
  async chat(message) {
    const response = await api.post("/groq/chat", {
      message,
    });

    return response.data;
  },
};

export default groqService;
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:9000/api/v1/auth",
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json"
  }
});
// 🔐 Automatically attach token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("Token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);
export const authApi = {
  register: (userData: any) => api.post("/register", userData, {
    headers: {
      "Content-Type": "application/json"
    }
  }),
  login: async (credentials: any) => {
    const response = await api.post("/login", credentials, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    console.log(response,"response from the login api");
    
    // ✅ Save token in localStorage if present
    const token = response.data?.data?.token;
    if (token) {
      localStorage.setItem("Token", token);
    }
    return response;
  },
  createJob: (jobData: any) => api.post("/createJob", jobData, {
    headers: {
      "Content-Type": "application/json"
    }
  }),
  getLoggedInUser: () => api.get("/me"),
  jobPostings: () => api.post("/createJob"),
};

export default api;
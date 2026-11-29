import axios from "axios";
//central communication setup between our React frontend and Spring Boot backend.
// Instead of configuring every HTTP request separately, we configure Axios once and reuse it throughout the application.

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, //VITE_API_BASE_URL=http://localhost:8080
//   api.post("/api/auth/login", data); ==http://localhost:8080/api/auth/login
  headers: {
    Accept: "application/json", //sending the request body in JSON format.
  },
});

// Attach the JWT to requests that need authentication.
api.interceptors.request.use((config) => {
    //An interceptor allows us to execute some code automatically before an HTTP request is sent.
  const token = localStorage.getItem("accessToken");

  if (token) { //If a token exists, we attach it to the request.
    config.headers.Authorization = `Bearer ${token}`; //This adds an Authorization header to the HTTP request.
  }

  return config;
});

export default api;
import axios, {
  AxiosRequestConfig,
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";

// Define API error response structure
export interface ApiErrorResponse {
  error: string;
  message?: string;
  statusCode?: number;
}

const api = axios.create({
  // Backend exposes routes under /api on port 5000 by default
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Add auth token if available
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => {
    // Handle request setup errors
    console.error("Request setup error:", error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError<ApiErrorResponse>) => {
    // Handle different error scenarios
    if (!error.response) {
      // Network error or server not responding
      console.error("Network error:", error.message);
      return Promise.reject(
        new Error("Network error. Please check your connection.")
      );
    }

    switch (error.response.status) {
      case 401:
        // Unauthorized - clear token and redirect to login
        if (typeof window !== "undefined") {
          localStorage.removeItem("token");
          window.location.href = "/login";
        }
        break;
      case 403:
        console.error("Forbidden access:", error.response.data);
        break;
      case 500:
        console.error("Server error:", error.response.data);
        break;
      default:
        console.error("API error:", error.response.data);
    }

    // Pass the error through
    return Promise.reject(error);
  }
);

export default api;

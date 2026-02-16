import axios from "axios";
import { evolve } from "ramda";

const api = axios.create({
  baseURL: 'https://smile-cart-backend-staging.neetodeployapp.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

// REQUEST INTERCEPTOR
// const requestInterceptors = () => {
api.interceptors.request.use(
  request => {
    // 1. Transform request data
    // const transformedRequest = evolve(
    //   { data: serializeKeysToSnakeCase, params: serializeKeysToSnakeCase },
    //   request
    // );

    // 2. Add auth token


    const token = localStorage.getItem("authToken");
    if (token) {
      request.headers.Authorization = `Bearer ${token}`;
    }

    return request;
  },
  error => {
    console.error("Request Error:", error);
    return Promise.reject(error);
  }
)
// };

// Add interceptors or any additional configuration if needed
// const responseInterceptors = () => {
api.interceptors.response.use(
  response => response.data,
  error => {
    console.error('API Error:', error.response || error.message);
    return Promise.reject(error);
  }
);
// }

// export default function initializeAxios() {
//   requestInterceptors();
//   responseInterceptors();
// }

export default api;
import api from "../apis/axios";

export const fetchProducts = () => api.get("/products");
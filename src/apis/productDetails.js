import api from "./axios";

export const fetchProductDetails = slug => api.get(`/products/${slug}`);
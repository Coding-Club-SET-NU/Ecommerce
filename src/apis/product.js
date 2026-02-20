import api from "../apis/axios";

export const fetchProducts = (params = {}) => {
  return api.get("/products" ,{params});
}
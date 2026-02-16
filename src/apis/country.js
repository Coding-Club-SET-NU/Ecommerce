import api from "./axios";

export const countryList = () => api.get("/countries");
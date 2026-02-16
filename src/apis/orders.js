import api from "./axios";

// export const orderList = () => api.get("/orders");

// export const orderDetails = (id) => api.get(`/orders/${id}`);

export const createOrder = (orderData) => api.post("/orders", orderData);

// export const updateOrder = (id, orderData) => api.put(`/orders/${id}`, orderData);

// export const deleteOrder = (id) => api.delete(`/orders/${id}`);
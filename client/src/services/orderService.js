import api from "./api";

export const orderService = {
  createOrder: (orderData) => {
    return api.post("/orders", orderData).then((res) => res.data);
  },

  getMyOrders: () => {
    return api.get("/orders/my-orders").then((res) => res.data);
  },

  getOrderById: (id) => {
    return api.get(`/orders/${id}`).then((res) => res.data);
  }
};

export default orderService;

import api from "./api";

export const adminService = {
  getDashboardStats: () => {
    return api.get("/admin/dashboard").then((res) => res.data);
  },

  getAllOrders: () => {
    return api.get("/admin/orders").then((res) => res.data);
  },

  updateOrderStatus: (id, status) => {
    return api.put(`/admin/orders/${id}/status`, { status }).then((res) => res.data);
  }
};

export default adminService;

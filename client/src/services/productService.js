import api from "./api";

export const productService = {
  getProducts: (params = {}) => {
    const query = new URLSearchParams();
    if (params.search) query.set("search", params.search);
    if (params.category) query.set("category", params.category);
    if (params.sort) query.set("sort", params.sort);
    if (params.featured) query.set("featured", params.featured);
    if (params.page) query.set("page", params.page.toString());
    if (params.limit) query.set("limit", params.limit.toString());
    return api.get(`/products?${query.toString()}`).then((res) => res.data);
  },

  getProductById: (id) => {
    return api.get(`/products/${id}`).then((res) => res.data);
  },

  createProduct: (productData) => {
    return api.post("/products", productData).then((res) => res.data);
  },

  updateProduct: (id, productData) => {
    return api.put(`/products/${id}`, productData).then((res) => res.data);
  },

  deleteProduct: (id) => {
    return api.delete(`/products/${id}`).then((res) => res.data);
  }
};

export default productService;

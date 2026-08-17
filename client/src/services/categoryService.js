import api from "./api";

export const categoryService = {
  getCategories: () => {
    return api.get("/categories").then((res) => res.data);
  },

  createCategory: (categoryData) => {
    return api.post("/categories", categoryData).then((res) => res.data);
  },

  updateCategory: (id, categoryData) => {
    return api.put(`/categories/${id}`, categoryData).then((res) => res.data);
  },

  deleteCategory: (id) => {
    return api.delete(`/categories/${id}`).then((res) => res.data);
  }
};

export default categoryService;

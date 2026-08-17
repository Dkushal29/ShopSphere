import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import toast from "react-hot-toast";

const empty = {
  name: "", description: "", price: "", image: "", category: "", stock: "", featured: false
};

export default function AdminProductForm() {
  const { id } = useParams();
  const edit = Boolean(id);
  const [form, setForm] = useState(empty);
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/categories").then(({ data }) => setCategories(data.categories));
    if (edit) {
      api.get(`/products/${id}`).then(({ data }) => setForm({
        ...data.product,
        category: data.product.category?._id || data.product.category
      }));
    }
  }, [edit, id]);

  const update = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: form.name,
        description: form.description,
        price: Number(form.price),
        image: form.image,
        category: form.category,
        stock: Number(form.stock),
        featured: Boolean(form.featured)
      };
      if (edit) await api.put(`/products/${id}`, payload);
      else await api.post("/products", payload);
      toast.success(edit ? "Product updated" : "Product created");
      navigate("/admin/products");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to save product");
    }
  };

  return (
    <>
      <div className="admin-header"><div><p className="eyebrow">CATALOG</p><h1>{edit ? "Edit product" : "Add product"}</h1></div></div>
      <form className="admin-panel form form-grid" onSubmit={submit}>
        <label>Name<input required name="name" value={form.name} onChange={update} /></label>
        <label>Category<select required name="category" value={form.category} onChange={update}><option value="">Select</option>{categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}</select></label>
        <label>Price<input required type="number" min="0" name="price" value={form.price} onChange={update} /></label>
        <label>Stock<input required type="number" min="0" name="stock" value={form.stock} onChange={update} /></label>
        <label className="span-2">Image URL<input required name="image" value={form.image} onChange={update} /></label>
        <label className="span-2">Description<textarea required name="description" value={form.description} onChange={update} rows="5" /></label>
        <label className="checkbox"><input type="checkbox" name="featured" checked={Boolean(form.featured)} onChange={update} /> Featured product</label>
        <div className="span-2"><button className="btn primary">{edit ? "Save changes" : "Create product"}</button></div>
      </form>
    </>
  );
}

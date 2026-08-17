import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import api from "../../services/api";
import toast from "react-hot-toast";

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: "", slug: "", description: "" });

  const load = () => api.get("/categories").then(({ data }) => setCategories(data.categories || [])).catch(() => setCategories([]));
  useEffect(() => { load(); }, []);

  const handleNameChange = (e) => {
    const name = e.target.value;
    const autoSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    setForm((prev) => ({
      ...prev,
      name,
      slug: prev.slug === "" || prev.slug === prev.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") ? autoSlug : prev.slug
    }));
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/categories", form);
      setForm({ name: "", slug: "", description: "" });
      load();
      toast.success("Category created successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to create category");
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this category?")) return;
    try {
      await api.delete(`/categories/${id}`);
      load();
      toast.success("Category deleted");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to delete category");
    }
  };

  return (
    <>
      <div className="admin-header"><div><p className="eyebrow">CATALOG</p><h1>Categories</h1></div></div>
      <div className="admin-two-col">
        <form className="admin-panel form" onSubmit={submit}>
          <h2>Add category</h2>
          <label>Name<input required value={form.name} onChange={handleNameChange} placeholder="e.g. Footwear" /></label>
          <label>Slug<input required value={form.slug} onChange={e => setForm({...form, slug:e.target.value})} placeholder="e.g. footwear" /></label>
          <label>Description<textarea value={form.description} onChange={e => setForm({...form, description:e.target.value})} placeholder="Brief department description..." /></label>
          <button className="btn primary">Create category</button>
        </form>
        <div className="admin-panel">
          <h2>Existing categories</h2>
          <div className="category-admin-list">
            {categories.map(c => <div key={c._id}><span><strong>{c.name}</strong><small>{c.slug}</small></span><button onClick={() => remove(c._id)}><Trash2 size={17} /></button></div>)}
          </div>
        </div>
      </div>
    </>
  );
}

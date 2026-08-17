import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name}`);
      navigate(location.state?.from || "/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return <AuthForm title="Welcome back." subtitle="Sign in to continue shopping." form={form} setForm={setForm} submit={submit} button="Sign in" footer={<>New here? <Link to="/register">Create an account</Link></>} />;
}

function AuthForm({ title, subtitle, form, setForm, submit, button, footer }) {
  return (
    <main className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">SHOPSPHERE</p>
        <h1>{title}</h1>
        <p>{subtitle}</p>
        <form onSubmit={submit} className="form">
          {setForm && title.includes("Create") && (
            <label>Name<input required value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          )}
          <label>Email<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          <label>Password<input required minLength="6" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
          <button className="btn primary wide">{button}</button>
        </form>
        <div className="auth-footer">{footer}</div>
      </div>
    </main>
  );
}

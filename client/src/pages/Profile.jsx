import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  return (
    <main className="section">
      <div className="container narrow">
        <div className="page-heading"><p className="eyebrow">ACCOUNT</p><h1>Your profile</h1></div>
        <div className="profile-card">
          <div><span>Name</span><strong>{user.name}</strong></div>
          <div><span>Email</span><strong>{user.email}</strong></div>
          <div><span>Role</span><strong>{user.role}</strong></div>
        </div>
      </div>
    </main>
  );
}

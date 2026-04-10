import { useAuth } from "../context/AuthContext";

export default function Navbar({ currentPage, onNavigate }) {
  const { user, logout } = useAuth();

  const links = [
    { id: "dashboard", label: "Tableau de bord", icon: "⊞" },
    { id: "articles", label: "Mes Articles", icon: "✍" },
    { id: "friends", label: "Amis", icon: "👥" },
  ];

  return (
    <nav className="navbar">
      <div className="nav-brand" onClick={() => onNavigate("dashboard")}>
        <span className="brand-icon">✦</span>
        <span className="brand-name">MonBlog</span>
      </div>

      <div className="nav-links">
        {links.map(link => (
          <button
            key={link.id}
            className={`nav-link ${currentPage === link.id ? "active" : ""}`}
            onClick={() => onNavigate(link.id)}
          >
            <span className="nav-icon">{link.icon}</span>
            <span>{link.label}</span>
          </button>
        ))}
      </div>

      <div className="nav-user">
        <div className="user-pill">
          <div className="nav-avatar">{user.fullName.charAt(0)}</div>
          <span className="nav-username">{user.fullName.split(" ")[0]}</span>
        </div>
        <button className="btn btn-sm btn-ghost" onClick={logout} title="Se déconnecter">
          ⎋ Quitter
        </button>
      </div>
    </nav>
  );
}

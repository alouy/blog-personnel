import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import ArticleCard from "../components/ArticleCard";

export default function Dashboard() {
  const { user, getFeedArticles, getMyFriends } = useAuth();
  const [filter, setFilter] = useState("all"); // all | mine | friends

  const allArticles = getFeedArticles();
  const friends = getMyFriends().filter(f => f.friendship.status === "accepted");

  const filtered = allArticles.filter(a => {
    if (filter === "mine") return a.authorId === user.id;
    if (filter === "friends") return a.authorId !== user.id;
    return true;
  });

  return (
    <div className="page-container">
      <div className="page-hero">
        <div>
          <h1 className="page-title">Bonjour, {user.fullName.split(" ")[0]} 👋</h1>
          <p className="page-subtitle">Voici votre fil d'actualité</p>
        </div>
        <div className="stats-row">
          <div className="stat-pill">
            <span className="stat-num">{allArticles.filter(a => a.authorId === user.id).length}</span>
            <span>mes articles</span>
          </div>
          <div className="stat-pill">
            <span className="stat-num">{friends.length}</span>
            <span>amis</span>
          </div>
        </div>
      </div>

      <div className="filter-tabs">
        {[["all","Tout"], ["mine","Mes articles"], ["friends","Mes amis"]].map(([val, label]) => (
          <button
            key={val}
            className={`filter-tab ${filter === val ? "active" : ""}`}
            onClick={() => setFilter(val)}
          >
            {label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h3>Aucun article pour l'instant</h3>
          <p>
            {filter === "friends"
              ? "Ajoutez des amis pour voir leurs articles ici."
              : "Créez votre premier article dans la section Articles."}
          </p>
        </div>
      ) : (
        <div className="articles-grid">
          {filtered.map(article => (
            <ArticleCard key={article.id} article={article} showAuthor />
          ))}
        </div>
      )}
    </div>
  );
}

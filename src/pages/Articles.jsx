import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import ArticleCard from "../components/ArticleCard";
import ArticleModal from "../components/ArticleModal";

export default function Articles() {
  const { getMyArticles, createArticle } = useAuth();
  const [showModal, setShowModal] = useState(false);

  const articles = getMyArticles();

  return (
    <div className="page-container">
      <div className="page-hero">
        <div>
          <h1 className="page-title">Mes Articles</h1>
          <p className="page-subtitle">{articles.length} article{articles.length !== 1 ? "s" : ""} publié{articles.length !== 1 ? "s" : ""}</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          ✦ Nouvel article
        </button>
      </div>

      {articles.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">✍️</div>
          <h3>Aucun article pour l'instant</h3>
          <p>Commencez à écrire votre premier article de blog !</p>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            Créer un article
          </button>
        </div>
      ) : (
        <div className="articles-grid">
          {articles.map(article => (
            <ArticleCard key={article.id} article={article} editable />
          ))}
        </div>
      )}

      {showModal && (
        <ArticleModal
          onClose={() => setShowModal(false)}
          onSave={(data) => {
            createArticle(data.title, data.content, data.isPublic, data.allowComments);
            setShowModal(false);
          }}
        />
      )}
    </div>
  );
}

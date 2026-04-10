import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import ArticleModal from "./ArticleModal";

export default function ArticleCard({ article, editable = false, showAuthor = false }) {
  const { user, deleteArticle, updateArticle, addComment, getUserById } = useAuth();
  const [expanded, setExpanded] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [comment, setComment] = useState("");
  const [showComments, setShowComments] = useState(false);

  const author = getUserById(article.authorId);
  const isOwner = article.authorId === user.id;
  const date = new Date(article.createdAt).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

  const handleComment = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    addComment(article.id, comment.trim());
    setComment("");
  };

  return (
    <div className={`article-card ${expanded ? "expanded" : ""}`}>
      <div className="article-header">
        <div className="article-meta">
          {showAuthor && author && (
            <div className="article-author">
              <div className="author-avatar">{author.fullName.charAt(0)}</div>
              <span>{author.fullName}</span>
              {isOwner && <span className="badge badge-blue">Vous</span>}
            </div>
          )}
          <div className="article-tags">
            <span className={`badge ${article.isPublic ? "badge-green" : "badge-gray"}`}>
              {article.isPublic ? "🌐 Public" : "🔒 Privé"}
            </span>
            {article.allowComments && <span className="badge badge-outline">💬</span>}
          </div>
        </div>
        <span className="article-date">{date}</span>
      </div>

      <h2 className="article-title">{article.title}</h2>

      <div className={`article-content ${!expanded ? "truncated" : ""}`}>
        {article.content}
      </div>

      {article.content.length > 150 && (
        <button className="link-btn read-more" onClick={() => setExpanded(!expanded)}>
          {expanded ? "Réduire ↑" : "Lire la suite →"}
        </button>
      )}

      <div className="article-footer">
        <div className="article-actions-left">
          {article.allowComments && (
            <button className="btn btn-ghost-sm" onClick={() => setShowComments(!showComments)}>
              💬 {article.comments.length} commentaire{article.comments.length !== 1 ? "s" : ""}
            </button>
          )}
        </div>

        {(editable || isOwner) && (
          <div className="article-actions-right">
            <button className="btn btn-ghost-sm" onClick={() => setShowEdit(true)}>✏️ Modifier</button>
            <button className="btn btn-ghost-sm danger" onClick={() => { if (window.confirm("Supprimer cet article ?")) deleteArticle(article.id); }}>
              🗑️ Supprimer
            </button>
          </div>
        )}
      </div>

      {showComments && article.allowComments && (
        <div className="comments-section">
          <div className="comments-list">
            {article.comments.length === 0 && (
              <p className="no-comments">Aucun commentaire pour l'instant.</p>
            )}
            {article.comments.map(c => (
              <div key={c.id} className="comment">
                <div className="comment-avatar">{c.authorName.charAt(0)}</div>
                <div className="comment-body">
                  <strong>{c.authorName}</strong>
                  <p>{c.text}</p>
                  <span className="comment-date">
                    {new Date(c.createdAt).toLocaleDateString("fr-FR")}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={handleComment} className="comment-form">
            <input
              type="text"
              placeholder="Écrire un commentaire..."
              value={comment}
              onChange={e => setComment(e.target.value)}
            />
            <button type="submit" className="btn btn-sm btn-primary">Envoyer</button>
          </form>
        </div>
      )}

      {showEdit && (
        <ArticleModal
          article={article}
          onClose={() => setShowEdit(false)}
          onSave={(data) => {
            updateArticle(article.id, data);
            setShowEdit(false);
          }}
        />
      )}
    </div>
  );
}

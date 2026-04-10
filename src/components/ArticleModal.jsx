import { useState } from "react";

export default function ArticleModal({ article = null, onClose, onSave }) {
  const [form, setForm] = useState({
    title: article?.title || "",
    content: article?.content || "",
    isPublic: article?.isPublic ?? true,
    allowComments: article?.allowComments ?? true,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) return;
    onSave(form);
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2>{article ? "Modifier l'article" : "Nouvel article"}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-group">
            <label>Titre *</label>
            <input
              type="text"
              placeholder="Un titre accrocheur..."
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Contenu *</label>
            <textarea
              rows={8}
              placeholder="Écrivez votre article ici..."
              value={form.content}
              onChange={e => setForm({ ...form, content: e.target.value })}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Visibilité</label>
              <div className="toggle-group">
                <button
                  type="button"
                  className={`toggle-btn ${form.isPublic ? "active" : ""}`}
                  onClick={() => setForm({ ...form, isPublic: true })}
                >
                  🌐 Public
                </button>
                <button
                  type="button"
                  className={`toggle-btn ${!form.isPublic ? "active" : ""}`}
                  onClick={() => setForm({ ...form, isPublic: false })}
                >
                  🔒 Privé
                </button>
              </div>
            </div>

            <div className="form-group">
              <label>Commentaires</label>
              <div className="toggle-group">
                <button
                  type="button"
                  className={`toggle-btn ${form.allowComments ? "active" : ""}`}
                  onClick={() => setForm({ ...form, allowComments: true })}
                >
                  💬 Autorisés
                </button>
                <button
                  type="button"
                  className={`toggle-btn ${!form.allowComments ? "active" : ""}`}
                  onClick={() => setForm({ ...form, allowComments: false })}
                >
                  🚫 Désactivés
                </button>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={onClose}>Annuler</button>
            <button type="submit" className="btn btn-primary">
              {article ? "Enregistrer" : "Publier l'article"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

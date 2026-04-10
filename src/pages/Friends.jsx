import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Friends() {
  const { searchUsers, getFriendshipStatus, sendFriendRequest, acceptFriendRequest, removeFriend, blockUser, getMyFriends } = useAuth();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [tab, setTab] = useState("friends"); // friends | requests | search

  const friends = getMyFriends();
  const accepted = friends.filter(f => f.friendship.status === "accepted");
  const pending = friends.filter(f => f.friendship.status === "pending" && !f.isMine);
  const sent = friends.filter(f => f.friendship.status === "pending" && f.isMine);
  const blocked = friends.filter(f => f.friendship.status === "blocked");

  const handleSearch = (e) => {
    const val = e.target.value;
    setQuery(val);
    if (val.trim().length > 0) {
      setResults(searchUsers(val));
    } else {
      setResults([]);
    }
  };

  const statusBadge = (status) => {
    const map = { accepted: ["✓ Amis", "badge-green"], pending: ["En attente", "badge-yellow"], blocked: ["Bloqué", "badge-red"] };
    const [label, cls] = map[status] || ["—", ""];
    return <span className={`badge ${cls}`}>{label}</span>;
  };

  return (
    <div className="page-container">
      <div className="page-hero">
        <div>
          <h1 className="page-title">Gestion des amis</h1>
          <p className="page-subtitle">{accepted.length} ami{accepted.length !== 1 ? "s" : ""} · {pending.length} invitation{pending.length !== 1 ? "s" : ""} reçue{pending.length !== 1 ? "s" : ""}</p>
        </div>
      </div>

      <div className="filter-tabs">
        {[
          ["friends", `Amis (${accepted.length})`],
          ["requests", `Invitations (${pending.length})`],
          ["search", "Rechercher"],
        ].map(([val, label]) => (
          <button key={val} className={`filter-tab ${tab === val ? "active" : ""}`} onClick={() => setTab(val)}>
            {label}
          </button>
        ))}
      </div>

      {tab === "search" && (
        <div>
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Rechercher par nom d'utilisateur..."
              value={query}
              onChange={handleSearch}
            />
          </div>

          {results.length === 0 && query && (
            <div className="empty-state small">
              <p>Aucun utilisateur trouvé pour « {query} »</p>
            </div>
          )}

          <div className="user-list">
            {results.map(u => {
              const fs = getFriendshipStatus(u.id);
              return (
                <div className="user-card" key={u.id}>
                  <div className="user-avatar">{u.fullName.charAt(0)}</div>
                  <div className="user-info">
                    <strong>{u.fullName}</strong>
                    <span>@{u.username}</span>
                  </div>
                  <div className="user-actions">
                    {!fs && (
                      <button className="btn btn-sm btn-primary" onClick={() => { sendFriendRequest(u.id); setResults(searchUsers(query)); }}>
                        + Ajouter
                      </button>
                    )}
                    {fs && statusBadge(fs.status)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === "requests" && (
        <div>
          {pending.length === 0 ? (
            <div className="empty-state small">
              <div className="empty-icon">📬</div>
              <p>Aucune invitation en attente</p>
            </div>
          ) : (
            <div className="user-list">
              {pending.map(({ friendship, user: u }) => (
                <div className="user-card" key={friendship.id}>
                  <div className="user-avatar">{u.fullName.charAt(0)}</div>
                  <div className="user-info">
                    <strong>{u.fullName}</strong>
                    <span>@{u.username} souhaite vous ajouter</span>
                  </div>
                  <div className="user-actions">
                    <button className="btn btn-sm btn-success" onClick={() => acceptFriendRequest(friendship.id)}>✓ Accepter</button>
                    <button className="btn btn-sm btn-danger" onClick={() => removeFriend(friendship.id)}>✕ Refuser</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {sent.length > 0 && (
            <>
              <h3 className="section-subtitle">Invitations envoyées</h3>
              <div className="user-list">
                {sent.map(({ friendship, user: u }) => (
                  <div className="user-card" key={friendship.id}>
                    <div className="user-avatar">{u.fullName.charAt(0)}</div>
                    <div className="user-info">
                      <strong>{u.fullName}</strong>
                      <span>@{u.username}</span>
                    </div>
                    <div className="user-actions">
                      <span className="badge badge-yellow">En attente</span>
                      <button className="btn btn-sm btn-outline" onClick={() => removeFriend(friendship.id)}>Annuler</button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {tab === "friends" && (
        <div>
          {accepted.length === 0 ? (
            <div className="empty-state small">
              <div className="empty-icon">👥</div>
              <p>Vous n'avez pas encore d'amis. Utilisez la recherche pour en ajouter !</p>
            </div>
          ) : (
            <div className="user-list">
              {accepted.map(({ friendship, user: u }) => (
                <div className="user-card" key={friendship.id}>
                  <div className="user-avatar">{u.fullName.charAt(0)}</div>
                  <div className="user-info">
                    <strong>{u.fullName}</strong>
                    <span>@{u.username}</span>
                  </div>
                  <div className="user-actions">
                    <button className="btn btn-sm btn-outline" onClick={() => removeFriend(friendship.id)}>Retirer</button>
                    <button className="btn btn-sm btn-danger" onClick={() => blockUser(friendship.id)}>Bloquer</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {blocked.length > 0 && (
            <>
              <h3 className="section-subtitle">Utilisateurs bloqués</h3>
              <div className="user-list">
                {blocked.map(({ friendship, user: u }) => (
                  <div className="user-card" key={friendship.id}>
                    <div className="user-avatar blocked">{u.fullName.charAt(0)}</div>
                    <div className="user-info">
                      <strong>{u.fullName}</strong>
                      <span>@{u.username}</span>
                    </div>
                    <div className="user-actions">
                      <span className="badge badge-red">Bloqué</span>
                      <button className="btn btn-sm btn-outline" onClick={() => removeFriend(friendship.id)}>Débloquer</button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

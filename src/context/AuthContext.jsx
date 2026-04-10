import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

// Simulated in-memory database
const db = {
  users: [
    { id: 1, fullName: "Alice Martin", username: "alice", password: "alice123" },
    { id: 2, fullName: "Bob Dupont", username: "bob", password: "bob123" },
  ],
  articles: [
    {
      id: 1, authorId: 2, title: "Mon premier article", 
      content: "Bonjour tout le monde ! Ceci est mon premier article de blog.",
      isPublic: true, allowComments: true,
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      comments: [{ id: 1, authorId: 1, authorName: "Alice Martin", text: "Super article !", createdAt: new Date().toISOString() }]
    },
    {
      id: 2, authorId: 2, title: "Voyage à Paris",
      content: "J'ai visité Paris ce weekend. Une ville magnifique avec une architecture incroyable.",
      isPublic: true, allowComments: true,
      createdAt: new Date(Date.now() - 43200000).toISOString(),
      comments: []
    },
  ],
  friendships: [
    { id: 1, requesterId: 1, receiverId: 2, status: "accepted" }
  ],
  nextUserId: 3,
  nextArticleId: 3,
  nextFriendshipId: 2,
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [dbState, setDbState] = useState(db);

  const login = (username, password) => {
    const found = dbState.users.find(
      u => u.username === username && u.password === password
    );
    if (found) { setUser(found); return { success: true }; }
    return { success: false, error: "Nom d'utilisateur ou mot de passe incorrect" };
  };

  const register = (fullName, username, password) => {
    if (dbState.users.find(u => u.username === username)) {
      return { success: false, error: "Ce nom d'utilisateur est déjà pris" };
    }
    const newUser = { id: dbState.nextUserId, fullName, username, password };
    setDbState(prev => ({ ...prev, users: [...prev.users, newUser], nextUserId: prev.nextUserId + 1 }));
    setUser(newUser);
    return { success: true };
  };

  const logout = () => setUser(null);

  // Articles
  const getMyArticles = () => dbState.articles.filter(a => a.authorId === user?.id);

  const getFeedArticles = () => {
    const myFriendIds = dbState.friendships
      .filter(f => f.status === "accepted" && (f.requesterId === user?.id || f.receiverId === user?.id))
      .map(f => f.requesterId === user?.id ? f.receiverId : f.requesterId);
    
    // Check blocks
    const blockedIds = dbState.friendships
      .filter(f => f.status === "blocked" && (f.requesterId === user?.id || f.receiverId === user?.id))
      .map(f => f.requesterId === user?.id ? f.receiverId : f.requesterId);

    return dbState.articles.filter(a => 
      (a.authorId === user?.id) || 
      (myFriendIds.includes(a.authorId) && !blockedIds.includes(a.authorId) && a.isPublic)
    ).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  };

  const createArticle = (title, content, isPublic, allowComments) => {
    const newArticle = {
      id: dbState.nextArticleId, authorId: user.id, title, content, isPublic, allowComments,
      createdAt: new Date().toISOString(), comments: []
    };
    setDbState(prev => ({ ...prev, articles: [...prev.articles, newArticle], nextArticleId: prev.nextArticleId + 1 }));
    return newArticle;
  };

  const updateArticle = (id, updates) => {
    setDbState(prev => ({
      ...prev,
      articles: prev.articles.map(a => a.id === id ? { ...a, ...updates } : a)
    }));
  };

  const deleteArticle = (id) => {
    setDbState(prev => ({ ...prev, articles: prev.articles.filter(a => a.id !== id) }));
  };

  const addComment = (articleId, text) => {
    setDbState(prev => ({
      ...prev,
      articles: prev.articles.map(a => a.id === articleId ? {
        ...a, comments: [...a.comments, {
          id: Date.now(), authorId: user.id, authorName: user.fullName,
          text, createdAt: new Date().toISOString()
        }]
      } : a)
    }));
  };

  // Friends
  const searchUsers = (query) => {
    if (!query.trim()) return [];
    return dbState.users.filter(u => u.id !== user.id && u.username.toLowerCase().includes(query.toLowerCase()));
  };

  const getFriendshipStatus = (userId) => {
    const f = dbState.friendships.find(f =>
      (f.requesterId === user.id && f.receiverId === userId) ||
      (f.requesterId === userId && f.receiverId === user.id)
    );
    if (!f) return null;
    return { ...f, isMine: f.requesterId === user.id };
  };

  const sendFriendRequest = (receiverId) => {
    const newF = { id: dbState.nextFriendshipId, requesterId: user.id, receiverId, status: "pending" };
    setDbState(prev => ({ ...prev, friendships: [...prev.friendships, newF], nextFriendshipId: prev.nextFriendshipId + 1 }));
  };

  const acceptFriendRequest = (friendshipId) => {
    setDbState(prev => ({
      ...prev,
      friendships: prev.friendships.map(f => f.id === friendshipId ? { ...f, status: "accepted" } : f)
    }));
  };

  const removeFriend = (friendshipId) => {
    setDbState(prev => ({ ...prev, friendships: prev.friendships.filter(f => f.id !== friendshipId) }));
  };

  const blockUser = (friendshipId) => {
    setDbState(prev => ({
      ...prev,
      friendships: prev.friendships.map(f => f.id === friendshipId ? { ...f, status: "blocked" } : f)
    }));
  };

  const getMyFriends = () => {
    return dbState.friendships
      .filter(f => (f.requesterId === user?.id || f.receiverId === user?.id) && f.status !== "none")
      .map(f => {
        const friendId = f.requesterId === user.id ? f.receiverId : f.requesterId;
        const friendUser = dbState.users.find(u => u.id === friendId);
        return { friendship: f, user: friendUser, isMine: f.requesterId === user.id };
      })
      .filter(f => f.user);
  };

  const getUserById = (id) => dbState.users.find(u => u.id === id);

  return (
    <AuthContext.Provider value={{
      user, login, register, logout,
      getMyArticles, getFeedArticles, createArticle, updateArticle, deleteArticle, addComment,
      searchUsers, getFriendshipStatus, sendFriendRequest, acceptFriendRequest, removeFriend, blockUser, getMyFriends,
      getUserById
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

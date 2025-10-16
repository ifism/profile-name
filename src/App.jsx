import React, { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = () => {
    setLoading(true);
    fetch("https://randomuser.me/api/?results=8")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.results);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="app-wrapper">
      <header className="header">
        <h1>Profile Page</h1>
        <p></p>
      </header>

      <main className="profile-grid">
        {users.map((user, index) => (
          <div key={index} className="profile-card">
            <img src={user.picture.large} alt="User" className="avatar" />
            <h2>{`${user.name.first} ${user.name.last}`}</h2>
            <div className="info">
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone}</p>
              <p><strong>Location:</strong> {`${user.location.city}, ${user.location.country}`}</p>
            </div>
          </div>
        ))}
      </main>

      <div className="btn-container">
        <button onClick={fetchUsers} className="refresh">
          🔄 Refresh Profiles
        </button>
      </div>

      <footer className="footer">
        <p>© 2025 Profile App</p>
      </footer>
    </div>
  );
}

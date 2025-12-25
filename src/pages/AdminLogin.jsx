import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin({ setIsAdmin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleLogin(e) {
  e.preventDefault();

  const savedPassword = localStorage.getItem("adminPassword");

  if (username === "admin" && password === savedPassword) {
    localStorage.setItem("isAdmin", "true");
    setIsAdmin(true);
    navigate("/");
  } else {
    alert("Invalid admin credentials");
  }
}


  return (
    <div className="container">
      <h2>Admin Login</h2>

      <form onSubmit={handleLogin}>
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default AdminLogin;

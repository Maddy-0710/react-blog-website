import { NavLink, useNavigate } from "react-router-dom";

function Navbar({ isAdmin, setIsAdmin }) {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("isAdmin");
    setIsAdmin(false);
    navigate("/");
  }

  return (
    <div style={{
      background: "#1e1e1e",
      padding: "12px",
      textAlign: "center"
    }}>
      <NavLink to="/" style={({ isActive }) => ({
        color: isActive ? "#00bfff" : "white",
        margin: "0 15px",
        textDecoration: "none"
      })}>
        Home
      </NavLink>

      {isAdmin && (
        <NavLink to="/add" style={({ isActive }) => ({
          color: isActive ? "#00bfff" : "white",
          margin: "0 15px",
          textDecoration: "none"
        })}>
          Add Blog
        </NavLink>
      )}

      <NavLink to="/about" style={({ isActive }) => ({
        color: isActive ? "#00bfff" : "white",
        margin: "0 15px",
        textDecoration: "none"
      })}>
        About
      </NavLink>
      <NavLink
  to="/change-password"
  style={{
    color: "white",
    margin: "0 15px",
    textDecoration: "none"
  }}
>
  Change Password
</NavLink>


      {!isAdmin && (
        <NavLink to="/admin" style={{
          color: "white",
          margin: "0 15px",
          textDecoration: "none"
        }}>
          Admin Login
        </NavLink>
      )}

      {isAdmin && (
        <button
          onClick={handleLogout}
          style={{
            marginLeft: "15px",
            background: "crimson"
          }}
        >
          Logout
        </button>
      )}
    </div>
  );
}

export default Navbar;

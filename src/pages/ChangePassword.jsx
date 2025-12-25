import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ChangePassword() {
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const navigate = useNavigate();

  function handleChange(e) {
    e.preventDefault();

    const savedPassword = localStorage.getItem("adminPassword");

    if (oldPass !== savedPassword) {
      alert("Old password incorrect");
      return;
    }

    localStorage.setItem("adminPassword", newPass);
    alert("Password changed successfully");
    navigate("/");
  }

  return (
    <div className="container">
      <h2>Change Admin Password</h2>

      <form onSubmit={handleChange}>
        <input
          type="password"
          placeholder="Old Password"
          value={oldPass}
          onChange={(e) => setOldPass(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder="New Password"
          value={newPass}
          onChange={(e) => setNewPass(e.target.value)}
        />
        <br /><br />

        <button type="submit">Change Password</button>
      </form>
    </div>
  );
}

export default ChangePassword;

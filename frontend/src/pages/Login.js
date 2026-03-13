import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../css/login.css";

function Login() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showRegister, setShowRegister] = useState(false);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      if (showRegister) {
        await axios.post("http://localhost:7000/api/auth/register", {
          name: data.name,
          email: data.email,
          password: data.password,
        });

        alert("Registered successfully. Now login.");
        setShowRegister(false);
        return;
      }

      const res = await axios.post("http://localhost:7000/api/auth/login", {
        email: data.email,
        password: data.password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "admin") navigate("/Admin");
      else navigate("/Order");

    } catch (err) {
      if (err.response?.status === 404) {
        setShowRegister(true);
        alert("User not found. Please register.");
      } else {
        alert(err.response?.data?.message || "Login failed");
      }
    }
  };

  return (
    <>
      <h1 className="title">GIFT SHOP MANAGEMENT SYSTEM</h1>

      <div className="login-container">
        <div className="login-box">
          <h2 className="login-title">
            {showRegister ? "Register" : "Login"}
          </h2>

          <form onSubmit={submit} className="login-form">

            {showRegister && (
              <input
                className="login-input"
                name="name"
                placeholder="Name"
                onChange={handleChange}
                required
              />
            )}

            <input
              className="login-input"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              required
            />

            <input
              className="login-input"
              name="password"
              type="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />

            <button type="submit" className="login-button">
              {showRegister ? "Register" : "Login"}
            </button>

            {/* Toggle Link */}
            <p className="login-link">
              {showRegister ? "Already have an account?" : "Don't have an account?"}
              <span
                onClick={() => setShowRegister(!showRegister)}
                style={{ color: "blue", cursor: "pointer", marginLeft: "5px" }}
              >
                {showRegister ? "Login" : "Register"}
              </span>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}

export default Login;
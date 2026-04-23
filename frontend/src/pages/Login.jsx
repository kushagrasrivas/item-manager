import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const API = "http://localhost:5000";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API}/api/auth/login`, form);
      console.log(res.data);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("name", res.data.name);
      window.location.href = "/dashboard";
    } catch (err) {
      setError(err.response?.data?.msg || "Login failed");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back</h2>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input style={styles.input} name="email" type="email" placeholder="Email" onChange={handleChange} required />
          <input style={styles.input} name="password" type="password" placeholder="Password" onChange={handleChange} required />
          <button style={styles.button} type="submit">Login</button>
        </form>
        <p style={styles.link}>Don't have an account? <a href="/register">Register</a></p>
      </div>
    </div>
  );
}

const styles = {
  container: { display:"flex", justifyContent:"center", alignItems:"center", height:"100vh", background:"#f0f2f5" },
  card: { background:"#fff", padding:"2rem", borderRadius:"10px", boxShadow:"0 2px 10px rgba(0,0,0,0.1)", width:"360px" },
  title: { textAlign:"center", marginBottom:"1.5rem", color:"#333" },
  input: { width:"100%", padding:"10px", marginBottom:"1rem", borderRadius:"6px", border:"1px solid #ccc", boxSizing:"border-box" },
  button: { width:"100%", padding:"10px", background:"#4f46e5", color:"#fff", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"1rem" },
  error: { color:"red", marginBottom:"1rem", textAlign:"center" },
  link: { textAlign:"center", marginTop:"1rem", fontSize:"0.9rem" }
};

export default Login;
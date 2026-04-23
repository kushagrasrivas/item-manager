import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const API = "http://localhost:5000";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/api/auth/register`, form);
      navigate("/login");
    } catch (err) {
  console.log(err.response);   // 👈 ye add karo
  setError(err.response?.data?.msg || "Registration failed");
}
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input style={styles.input} name="name" placeholder="Full Name" onChange={handleChange} required />
          <input style={styles.input} name="email" type="email" placeholder="Email" onChange={handleChange} required />
          <input style={styles.input} name="password" type="password" placeholder="Password" onChange={handleChange} required />
          <button style={styles.button} type="submit">Register</button>
        </form>
        <p style={styles.link}>Already have an account? <a href="/login">Login</a></p>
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

export default Register;
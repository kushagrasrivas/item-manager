import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:5000";

function Dashboard() {
  const [items, setItems] = useState([]);
const [form, setForm] = useState({
  itemName: "",
  description: "",
  type: "Lost",
  location: "",
  date: "",
  contactInfo: "",
});
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const name = localStorage.getItem("name");

  const fetchItems = async () => {
  try {
    const res = await axios.get(`${API}/api/items`);
    setItems(res.data);
    } catch {
      setError("Failed to add item");
    }
  };

  useEffect(() => {
  if (!token) {
    navigate("/login");
    return;
  }
  fetchItems();
}, [token, navigate]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/api/items`, form, {
  headers: { Authorization: `Bearer ${token}` },
});
setForm({
  itemName: "",
  description: "",
  type: "Lost",
  location: "",
  date: "",
  contactInfo: "",
});
fetchItems();
    } catch {
      setError("Failed to add items");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const total = items.length;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>Welcome, {name} 👋</h2>
        <button onClick={handleLogout} style={styles.logout}>Logout</button>
      </div>

      {error && <p style={styles.error}>{error}</p>}

      <div style={styles.card}>
        <h3>Add Item</h3>
<form onSubmit={handleSubmit} style={styles.form}>
  <input
    style={styles.input}
    name="itemName"
    placeholder="Item Name"
    value={form.itemName}
    onChange={handleChange}
    required
  />

  <input
    style={styles.input}
    name="description"
    placeholder="Description"
    value={form.description}
    onChange={handleChange}
    required
  />

  <select
    style={styles.input}
    name="type"
    value={form.type}
    onChange={handleChange}
  >
    <option>Lost</option>
    <option>Found</option>
  </select>

  <input
    style={styles.input}
    name="location"
    placeholder="Location"
    value={form.location}
    onChange={handleChange}
  />

  <input
    style={styles.input}
    name="date"
    type="date"
    value={form.date}
    onChange={handleChange}
  />

  <input
    style={styles.input}
    name="contactInfo"
    placeholder="Contact Info"
    value={form.contactInfo}
    onChange={handleChange}
  />

  <button style={styles.button} type="submit">
    Add Item
  </button>
</form>
      </div>

      <div style={styles.card}>
        <div style={styles.listHeader}>
          <h3>All Items</h3>
          <span style={styles.total}>Total Items: {total}</span>
        </div>
        {items.length === 0 ? <p>No items yet.</p> : (
          <table style={styles.table}>
            <thead>
              <tr>{["Item","Description","Type","Location","Date"].map(h => <th key={h} style={styles.th}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item._id}>
  <td style={styles.td}>{item.itemName}</td>
  <td style={styles.td}>{item.description}</td>
  <td style={styles.td}>{item.type}</td>
  <td style={styles.td}>{item.location}</td>
  <td style={styles.td}>
    {item.date ? new Date(item.date).toLocaleDateString() : "N/A"}
  </td>
</tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth:"800px", margin:"0 auto", padding:"2rem", fontFamily:"sans-serif" },
  header: { display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1.5rem" },
  logout: { padding:"8px 16px", background:"#ef4444", color:"#fff", border:"none", borderRadius:"6px", cursor:"pointer" },
  card: { background:"#fff", padding:"1.5rem", borderRadius:"10px", boxShadow:"0 2px 10px rgba(0,0,0,0.08)", marginBottom:"1.5rem" },
  form: { display:"flex", flexDirection:"column", gap:"0.75rem" },
  input: { padding:"10px", borderRadius:"6px", border:"1px solid #ccc", fontSize:"1rem" },
  button: { padding:"10px", background:"#4f46e5", color:"#fff", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"1rem" },
  error: { color:"red" },
  listHeader: { display:"flex", justifyContent:"space-between", alignItems:"center" },
  total: { fontWeight:"bold", color:"#4f46e5", fontSize:"1.1rem" },
  table: { width:"100%", borderCollapse:"collapse", marginTop:"1rem" },
  th: { textAlign:"left", padding:"10px", borderBottom:"2px solid #e5e7eb", color:"#6b7280" },
  td: { padding:"10px", borderBottom:"1px solid #f3f4f6" }
};

export default Dashboard;
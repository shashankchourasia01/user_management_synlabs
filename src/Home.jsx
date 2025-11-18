import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

// API URL constant
const API_URL = "https://jsonplaceholder.typicode.com/users";

//  i will use inline css
const styles = {
  container: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    textAlign: "center",
    color: "#333",
    marginBottom: "30px",
  },
  button: {
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "5px",
    cursor: "pointer",
    margin: "5px",
    fontSize: "14px",
  },
  userCard: {
    backgroundColor: "white",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "15px",
    margin: "10px 0",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  form: {
    backgroundColor: "#f8f9fa",
    padding: "20px",
    borderRadius: "8px",
    margin: "20px 0",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "5px 0",
    border: "1px solid #ddd",
    borderRadius: "4px",
  },
};

function Home() {
  // State variables
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  // Form data state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // Component load hote hi users fetch karega
  useEffect(() => {
    fetchUsers();
  }, []);

  // Users fetch function
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setUsers(response.data);
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Error fetching users. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  // Form input change handle
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // it will create new user
  const handleCreateUser = async (e) => {
    e.preventDefault();

    // Naya user object banayega
    const newUser = {
      id: users.length + 1, // Simple ID generation
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
    };

    // Local state update karega
    setUsers((prev) => [newUser, ...prev]);

    // Form reset karo
    setFormData({ name: "", email: "", phone: "" });
    setShowForm(false);

    alert("User successfully created!");
  };

  // User edit karega
  const handleEditUser = (user) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
    });
  };

  // Updated  user save karo
  const handleUpdateUser = async (e) => {
    e.preventDefault();

    // Users array update karo
    setUsers((prev) =>
      prev.map((user) =>
        user.id === editingUser.id ? { ...user, ...formData } : user
      )
    );

    // Reset form
    setFormData({ name: "", email: "", phone: "" });
    setEditingUser(null);

    alert("User successfully updated!");
  };

  // User delete karega
  const handleDeleteUser = async (userId) => {
    if (window.confirm("Kya aap sure hain delete karna?")) {
      setUsers((prev) => prev.filter((user) => user.id !== userId));
      alert("User successfully deleted!");
    }
  };

  // Form cancel karega
  const handleCancel = () => {
    setShowForm(false);
    setEditingUser(null);
    setFormData({ name: "", email: "", phone: "" });
  };

  return (
    <div style={styles.container}>
      {/* Page Header */}
      <div style={styles.header}>
        <h1>User Management App</h1>
        <p>Create, Read, Update, Delete Users</p>
      </div>

      {/* Add User Button */}
      {!showForm && !editingUser && (
        <button style={styles.button} onClick={() => setShowForm(true)}>
          + Add New User
        </button>
      )}

      {/* Create/Edit Form */}
      {(showForm || editingUser) && (
        <div style={styles.form}>
          <h3>{editingUser ? "Edit User" : "Create New User"}</h3>
          <form onSubmit={editingUser ? handleUpdateUser : handleCreateUser}>
            <input
              style={styles.input}
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
            <input
              style={styles.input}
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
            <input
              style={styles.input}
              type="tel"
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleInputChange}
              required
            />

            <button type="submit" style={styles.button}>
              {editingUser ? "Update User" : "Create User"}
            </button>
            <button
              type="button"
              style={{ ...styles.button, backgroundColor: "#6c757d" }}
              onClick={handleCancel}
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      {/* Loading Message */}
      {loading && <p style={{ textAlign: "center" }}>Loading users...</p>}

      {/* Users List */}
      {!loading &&
        users.map((user) => (
          <div key={user.id} style={styles.userCard}>
            <h3>{user.name}</h3>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Phone:</strong> {user.phone}
            </p>

            {/* Action Buttons */}
            <div>
              <Link to={`/user/${user.id}`}>
                <button style={styles.button}>View Details</button>
              </Link>

              <button
                style={{ ...styles.button, backgroundColor: "#28a745" }}
                onClick={() => handleEditUser(user)}
              >
                Edit
              </button>

              <button
                style={{ ...styles.button, backgroundColor: "#dc3545" }}
                onClick={() => handleDeleteUser(user.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
    </div>
  );
}

export default Home;

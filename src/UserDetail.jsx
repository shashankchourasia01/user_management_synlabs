import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

// inline css
const styles = {
  container: {
    maxWidth: "600px",
    margin: "0 auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    backgroundColor: "white",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "20px",
    marginTop: "20px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  button: {
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "5px",
    cursor: "pointer",
    textDecoration: "none",
    display: "inline-block",
    marginBottom: "20px",
  },
};

function UserDetail() {
  // URL se user ID nikal lega
  const { id } = useParams();

  // State variables
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // User data fetch karo
  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `https://jsonplaceholder.typicode.com/users/${id}`
        );
        setUser(response.data);
      } catch (error) {
        console.error("Error fetching user:", error);
        alert("Error fetching user details.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  // Loading state
  if (loading) {
    return (
      <div style={styles.container}>
        <p>Loading user details...</p>
      </div>
    );
  }

  // User not found
  if (!user) {
    return (
      <div style={styles.container}>
        <h2>User Not Found</h2>
        <Link to="/" style={styles.button}>
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Back Button */}
      <Link to="/" style={styles.button}>
        ← Back to Users
      </Link>

      {/* User Details Card */}
      <div style={styles.card}>
        <h1>{user.name}</h1>

        <div style={{ lineHeight: "1.8" }}>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Phone:</strong> {user.phone}
          </p>
          <p>
            <strong>Website:</strong> {user.website}
          </p>

          {user.company && (
            <p>
              <strong>Company:</strong> {user.company.name}
            </p>
          )}

          {user.address && (
            <p>
              <strong>Address:</strong> {user.address.street},{" "}
              {user.address.city}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserDetail;

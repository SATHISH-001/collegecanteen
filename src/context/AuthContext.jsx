import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

// 1. Create the context
export const AuthContext = createContext();

// 2. Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Configure axios defaults
  useEffect(() => {
    axios.defaults.baseURL = "http://localhost:5000/api";
    
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common["Authorization"];
    }
  }, [token]);

  // Register
  const register = async (userData) => {
    try {
      const response = await axios.post("/auth/register", userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  };

  // Login
  const login = async (email, password) => {
    try {
      const response = await axios.post("/auth/login", {
        email: email.trim(),
        password
      });
      
      if (response.data.token) {
        const { token: newToken, user: userData } = response.data;
        
        // Store token
        localStorage.setItem("token", newToken);
        setToken(newToken);
        setUser(userData);
        
        // Set axios header
        axios.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;
        
        return response.data;
      }
    } catch (error) {
      throw error.response?.data || error;
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    delete axios.defaults.headers.common["Authorization"];
    navigate("/login");
  };

  // Verify authentication on first load
  useEffect(() => {
    const verifyAuth = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get("/auth/verify");
        setUser(response.data.user);
      } catch (error) {
        console.error("Auth verification failed:", error);
        logout();
      } finally {
        setLoading(false);
      }
    };

    verifyAuth();
  }, [token]);

  const value = {
    user,
    token,
    loading,
    register,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// 3. Custom hook for consuming auth
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
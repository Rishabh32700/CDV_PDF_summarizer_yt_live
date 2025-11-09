import { createContext, useContext, useState, useEffect } from "react";
import { authService } from "../services/authService";
import { useNavigate } from "react-router-dom";
const AuthContext = createContext({
  _id: "690f217610689c52f5fc09ca",
  name: "RISHABH SHARMA",
  email: "abc@gmail.com",
  createdAt: "2025-11-08T10:54:46.257Z",
  updatedAt: "2025-11-08T10:54:46.257Z",
  __v: 0,
});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used in provider !!!");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate()

  const login = async (email, password) => {
    try {
      const response = await authService.login(email, password);
      if (response?.success) {
        localStorage.setItem("token", response?.data?.token);
        if(isLoggedIn){
navigate("/")
        }
        await fetchUserProfile();
        return { success: true };
      }
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.error || "login failed !!!",
      };
    }
  };
  const register = async (name, email, password) => {
    try {
      const response = await authService.register(name, email, password);
      if (response?.success) {
        localStorage.setItem("token", response?.data?.token);
        await fetchUserProfile();
        return { success: true };
      }
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.error || "Registration failed !!!",
      };
    }
  };
  const logout = async () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUserData(null);
    setIsLoggedIn(false);
  };
  const fetchUserProfile = async (email) => {
    try {
      const response = await authService.fetchUserProfile(email);
      if (response?.success) {
        setUserData(response?.data?.user);
        localStorage.setItem("user", JSON.stringify(response?.data?.user));
        setIsLoggedIn(true);
        return { success: true };
      }
    } catch (err) {
      logout();
      return {
        success: false,
        error: err.response?.data?.error || "User Data failed !!!",
      };
    }
  };

  const value = {
    isLoggedIn,
    loading,
    userData,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

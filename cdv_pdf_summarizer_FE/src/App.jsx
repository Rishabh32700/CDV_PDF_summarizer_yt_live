import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoutes from "./components/ProtectedRoutes";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import FlashCards from "./pages/Flashcards";
import Documents from "./pages/Documents";
import Quizzes from "./pages/Quizzes";

function App() {
  const { isLoggedIn, loading } = useAuth();
  if (loading) {
    return <h1>loading...</h1>;
  }

  return (
    <>
      <Router>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={isLoggedIn ? <Navigate to="/dashboard" replace /> : <Login />} />
            <Route path="/register" element={isLoggedIn ? <Navigate to="/dashboard" replace /> : <Register />} />
            <Route
              path="/"
              element={
                <ProtectedRoutes>
                  <Dashboard />
                </ProtectedRoutes>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoutes>
                  <Dashboard />
                </ProtectedRoutes>
              }
            />
            <Route
              path="/documents"
              element={
                <ProtectedRoutes>
                  <Documents />
                </ProtectedRoutes>
              }
            />
            <Route
              path="/flashCards"
              element={
                <ProtectedRoutes>
                  <FlashCards />
                </ProtectedRoutes>
              }
            />
            <Route
              path="/quizzes"
              element={
                <ProtectedRoutes>
                  <Quizzes />
                </ProtectedRoutes>
              }
            />
          </Routes>
        </AuthProvider>
      </Router>
    </>
  );
}

export default App;

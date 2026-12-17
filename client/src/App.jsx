import { Link, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import StaffSignIn from "./pages/StaffSignIn";
import StaffDashboard from "./pages/StaffDashboard";
import "./App.css";

function Home() {
  return (
    <div className="card">
      <h1>CivicSetu</h1>
      <p>Ward service tracker</p>
      <Link to="/staff/sign-in">Ward staff sign in</Link>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/staff/sign-in" element={<StaffSignIn />} />
      <Route
        path="/staff/dashboard"
        element={
          <ProtectedRoute roles={["clerk", "admin"]}>
            <StaffDashboard />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<p>Page not found</p>} />
    </Routes>
  );
}
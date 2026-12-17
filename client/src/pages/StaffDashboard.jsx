import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function StaffDashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    navigate("/staff/sign-in");
  }

  return (
    <div className="card">
      <h1>Staff dashboard</h1>
      <p>Name: {user.name}</p>
      <p>Role: {user.role}</p>
      <p>Ward: {user.wardNo}</p>
      <button onClick={handleSignOut}>Sign out</button>
    </div>
  );
}
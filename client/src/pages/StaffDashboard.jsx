import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import StaffRequests from "./StaffRequests";

export default function StaffDashboard() {
  const { user, signOut } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    navigate("/staff/sign-in");
  }

  const role =
    user.role === "admin" ? t("प्रशासक", "Admin") : t("सहायक", "Clerk");

  const ward = t(String(user.wardNo).replace(/\d/g, (d) => "०१२३४५६७८९"[d]), user.wardNo);

  const buttonStyle = {
    width: "100%",
    padding: 12,
    color: "white",
    background: "#1f4e9c",
    border: "none",
    borderRadius: 6,
  };

  return (
    <div className="card">
      <h1>{t("कर्मचारी ड्यासबोर्ड", "Staff dashboard")}</h1>
      <p>{t("नाम", "Name")}: {user.name}</p>
      <p>{t("भूमिका", "Role")}: {role}</p>
      <p>{t("वडा", "Ward")}: {ward}</p>
      <button style={buttonStyle} onClick={handleSignOut}>
        {t("बाहिरिनुहोस्", "Sign out")}
      </button>
      <StaffRequests />
    </div>
  );
}
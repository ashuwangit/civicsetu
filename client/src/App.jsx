import { Link, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import StaffSignIn from "./pages/StaffSignIn";
import StaffDashboard from "./pages/StaffDashboard";
import Nibedan from "./pages/Nibedan";
import Track from "./pages/Track";
import { useLanguage } from "./context/LanguageContext";
import "./App.css";

function Home() {
  const { t } = useLanguage();
  return (
    <div className="card">
      <h1>{t("नागरिकसेतु", "CivicSetu")}</h1>
      <p>{t("वडा सेवा ट्र्याकर", "Ward service tracker")}</p>
      <p><Link to="/nibedan">{t("निवेदन तयार गर्नुहोस्", "Create nibedan")}</Link></p>
      <p><Link to="/track">{t("निवेदनको अवस्था हेर्नुहोस्", "Track application")}</Link></p>
      <p><Link to="/staff/sign-in">{t("वडा कर्मचारी प्रवेश", "Ward staff sign in")}</Link></p>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/nibedan" element={<Nibedan />} />
      <Route path="/track" element={<Track />} />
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

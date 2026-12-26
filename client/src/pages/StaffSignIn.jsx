import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

export default function StaffSignIn() {
  const { user, signIn } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/staff/dashboard" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await signIn(email, password);
      navigate("/staff/dashboard");
    } catch (err) {
      const status = err.response?.status;
      if (status === 401) {
        setError({ ne: "इमेल वा पासवर्ड मिलेन।", en: "Invalid email or password." });
      } else if (status === 429) {
        setError({ ne: "धेरै पटक प्रयास भयो। पछि प्रयास गर्नुहोस्।", en: "Too many attempts. Try again later." });
      } else {
        setError({ ne: "प्रवेश हुन सकेन। फेरि प्रयास गर्नुहोस्।", en: "Could not sign in. Please try again." });
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="card">
      <h1>{t("नागरिकसेतु", "CivicSetu")}</h1>
      <h2>{t("वडा कर्मचारी प्रवेश", "Ward staff sign in")}</h2>
      <form onSubmit={handleSubmit}>
        <label>
          {t("इमेल", "Email")}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label>
          {t("पासवर्ड", "Password")}
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        {error && <p className="error">{t(error.ne, error.en)}</p>}
        <button type="submit" disabled={submitting}>
          {submitting
            ? t("प्रवेश हुँदैछ...", "Signing in...")
            : t("प्रवेश गर्नुहोस्", "Sign in")}
        </button>
      </form>
    </div>
  );
}
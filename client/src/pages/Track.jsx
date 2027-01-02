import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function Track() {
  const { t } = useLanguage();
  const [token, setToken] = useState("");
  const [phoneLast4, setPhoneLast4] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const statusText = {
    submitted: t("पेश भयो", "Submitted"),
    darta_registered: t("दर्ता भयो", "Darta registered"),
    approved: t("स्वीकृत भयो", "Approved"),
    chalani_issued: t("चलानी भयो", "Chalani issued"),
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setResult(null);
    try {
      const res = await fetch("http://localhost:5000/api/requests/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, phoneLast4 }),
      });
      if (res.status === 404) return setError("notFound");
      if (res.status === 429) return setError("tooMany");
      if (!res.ok) return setError("server");
      setResult(await res.json());
    } catch {
      setError("server");
    }
  }

  const errorText = {
    notFound: t("निवेदन भेटिएन। टोकन र फोनको अंक जाँच्नुहोस्।", "No application found. Check your token and phone digits."),
    tooMany: t("धेरै पटक प्रयास भयो। केही बेरपछि फेरि प्रयास गर्नुहोस्।", "Too many tries. Please try again later."),
    server: t("अहिले जाँच गर्न सकिएन।", "Could not check right now."),
  };

  return (
    <div className="card nibedan">
      <Link to="/">← {t("मुख्य पृष्ठ", "Home")}</Link>
      <h1>{t("निवेदनको अवस्था", "Track application")}</h1>
      <h2>{t("टोकन र फोनको अन्तिम ४ अंक लेख्नुहोस्।", "Enter your token and last 4 phone digits.")}</h2>

      <form onSubmit={handleSubmit}>
        <label>
          {t("टोकन", "Token")}
          <input
            value={token}
            onChange={(e) => setToken(e.target.value)}
            required
            placeholder="CS-2083-W2-XXXXXX"
          />
        </label>
        <label style={{ gridColumn: "1 / -1" }}>
          {t("फोनको अन्तिम ४ अंक", "Last 4 digits of phone")}
          <input
            value={phoneLast4}
            onChange={(e) => setPhoneLast4(e.target.value)}
            required
            maxLength={4}
            inputMode="numeric"
            pattern="[0-9]{4}"
            placeholder="0000"
          />
        </label>
        <button type="submit">{t("अवस्था हेर्नुहोस्", "Check status")}</button>
      </form>

      {error && <p className="error">{errorText[error]}</p>}
      {result && (
        <div className="letter">
          <strong>{statusText[result.status]}</strong>
          <br />
          {t(result.nextNe, result.nextEn)}
        </div>
      )}
    </div>
  );
}
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function SubmitBox({ serviceCode, details }) {
  const { t } = useLanguage();
  const [docs, setDocs] = useState([]);
  const [checked, setChecked] = useState([]);
  const [phone, setPhone] = useState("");
  const [token, setToken] = useState("");
  const [error, setError] = useState("");

  // get the document list for this service
  useEffect(() => {
    fetch(`http://localhost:5000/api/services/${serviceCode}`)
      .then((res) => res.json())
      .then((data) => setDocs(data.requiredDocs || []))
      .catch(() => setError(t("अहिले जडान हुन सकेन।", "Could not connect.")));
  }, [serviceCode]);

  const toggle = (key) =>
    setChecked(checked.includes(key) ? checked.filter((k) => k !== key) : [...checked, key]);

  const allTicked = docs.length > 0 && docs.every((d) => !d.required || checked.includes(d.key));

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("http://localhost:5000/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serviceCode, phone, details, checkedDocs: checked }),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.message);
      setToken(data.token);
    } catch {
      setError(t("पेश गर्न सकिएन।", "Could not submit."));
    }
  }

  if (token) {
    return (
      <div className="letter">
        {t("तपाईंको टोकन:", "Your token:")} <strong>{token}</strong>
        <br />
        {t("यो टोकन सुरक्षित राख्नुहोस्।", "Keep this token safe.")}
        <br />
        <Link to="/track">{t("अवस्था हेर्नुहोस्", "Track application")}</Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "block", marginTop: 20 }}>
      <p><strong>{t("तपाईंसँग भएका कागजातमा चिन्ह लगाउनुहोस्", "Tick the documents you have")}</strong></p>
      {docs.map((d) => (
        <label key={d.key} style={{ flexDirection: "row", gap: 8, marginBottom: 10 }}>
          <input
            type="checkbox"
            checked={checked.includes(d.key)}
            onChange={() => toggle(d.key)}
            style={{ width: "auto", margin: 0 }}
          />
          {t(d.labelNe, d.labelEn)}
        </label>
      ))}
      <label>
        {t("फोन नम्बर", "Phone number")}
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          maxLength={10}
          pattern="[0-9]{10}"
          placeholder="9800000000"
        />
      </label>
      <button type="submit" disabled={!allTicked} style={{ marginTop: 14, opacity: allTicked ? 1 : 0.5 }}>
        {t("निवेदन पेश गर्नुहोस्", "Submit application")}
      </button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import SubmitBox from "./SubmitBox";

export default function Nibedan() {
  const { t } = useLanguage();
  const [serviceCode, setServiceCode] = useState("NAGARIKTA_SIFARIS");
  const [details, setDetails] = useState({ gender: "female" });
  const [letter, setLetter] = useState("");
  const [error, setError] = useState(false);
  const isCitizen = serviceCode === "NAGARIKTA_SIFARIS";

  const change = (key, value) => setDetails({ ...details, [key]: value });

  // one text box, reused. "example" is the grey placeholder
  const field = (key, ne, en, example) => (
    <label key={key}>
      {t(ne, en)}
      <input
        value={details[key] || ""}
        onChange={(e) => change(key, e.target.value)}
        required
        placeholder={example}
        pattern={key === "birthDate" ? undefined : "[\\u0900-\\u097F ]+"}
        title={t("नेपालीमा लेख्नुहोस्", "Please type in Nepali")}
      />
    </label>
  );

  async function handleSubmit(e) {
    e.preventDefault();
    setError(false);
    setLetter("");
    try {
      const res = await fetch("http://localhost:5000/api/nibedan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serviceCode, details }),
      });
      const data = await res.json();
      if (!res.ok) return setError(true);
      setLetter(data.letter);
    } catch {
      setError(true);
    }
  }

  return (
    <div className="card nibedan">
      <Link to="/">← {t("मुख्य पृष्ठ", "Home")}</Link>
      <h1>{t("निवेदन तयार गर्नुहोस्", "Create nibedan")}</h1>
      <h2>{t("कृपया नाम र टोल नेपालीमा लेख्नुहोस्।", "Please write names and tole in Nepali.")}</h2>

      <form onSubmit={handleSubmit}>
        <label>
          {t("सेवा", "Service")}
          <select value={serviceCode}
            onChange={(e) => { setServiceCode(e.target.value); setLetter(""); }}>
            <option value="NAGARIKTA_SIFARIS">{t("नागरिकता सिफारिस", "Citizenship")}</option>
            <option value="JANMA_DARTA_SIFARIS">{t("जन्म दर्ता सिफारिस", "Birth registration")}</option>
          </select>
        </label>
        {field("name", "निवेदकको नाम", "Applicant's name", "जस्तै: सीता शर्मा")}
        {isCitizen && field("fatherName", "बुबाको नाम", "Father's name", "जस्तै: रामप्रसाद शर्मा")}
        {!isCitizen && field("childName", "बच्चाको नाम", "Child's name", "जस्तै: आरव शर्मा")}
        {!isCitizen && field("birthDate", "जन्म मिति (वि.सं.)", "Birth date (BS)", "2083-05-10")}
        {field("address", "टोल", "Tole", "जस्तै: शान्ति टोल")}
        <label>
          {isCitizen ? t("लिङ्ग", "Gender") : t("बच्चाको लिङ्ग", "Child's gender")}
          <select value={details.gender} onChange={(e) => change("gender", e.target.value)}>
            <option value="female">{t("महिला", "Female")}</option>
            <option value="male">{t("पुरुष", "Male")}</option>
          </select>
        </label>
        <button type="submit">{t("निवेदन बनाउनुहोस्", "Generate letter")}</button>
      </form>

      {error && <p className="error">{t("निवेदन बन्न सकेन।", "Could not create the letter.")}</p>}
      {letter && <pre className="letter">{letter}</pre>}
      {letter && <SubmitBox serviceCode={serviceCode} details={details} />}
    </div>
  );
}
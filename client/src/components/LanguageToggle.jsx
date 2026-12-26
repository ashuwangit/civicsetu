import { useLanguage } from "../context/LanguageContext";

export default function LanguageToggle() {
  const { lang, changeLang } = useLanguage();

  const style = (code) => ({
    background: lang === code ? "white" : "transparent",
    color: lang === code ? "#1f4e9c" : "white",
    border: "none",
    padding: "2px 8px",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: "bold",
  });

  return (
    <div style={{ display: "inline-flex", background: "#1f4e9c", padding: 3 }}>
      <button type="button" style={style("ne")} onClick={() => changeLang("ne")}>
        नेपाली
      </button>
      <button type="button" style={style("en")} onClick={() => changeLang("en")}>
        EN
      </button>
    </div>
  );
}
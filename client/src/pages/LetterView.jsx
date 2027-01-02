import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import SubmitBox from "./SubmitBox";

const toNe = (s) => s.replace(/[0-9]/g, (d) => "०१२३४५६७८९"[d]);
const toEn = (s) => s.replace(/[०-९]/g, (d) => "०१२३४५६७८९".indexOf(d));

// when printing, show only the letter
const printStyle = `@media print {
  body * { visibility: hidden; }
  .print-letter, .print-letter * { visibility: visible; }
  @page { size: A4; margin: 0; }
  html, body { height: 296mm; margin: 0; overflow: hidden; }
  .print-letter { position: absolute; left: 0; top: 0; width: 100%; box-sizing: border-box; margin: 0; padding: 18mm 20mm !important; border: none !important; background: white !important; white-space: pre-wrap; font-size: 12pt !important; line-height: 1.5 !important; }
}`;

export default function LetterView({ letter, serviceCode, details }) {
  const { t } = useLanguage();
  const [date, setDate] = useState("");
  const [phone, setPhone] = useState("");
  const [oldName, setOldName] = useState("");
  const [oldWard, setOldWard] = useState("");

  // fill the blanks here in the browser
  let text = letter;
  if (date) text = text.replace("२०८३ / ____ / ____", date);
  if (phone) text = text.replace(/(सम्पर्क नं\.: )\.+/, `$1${phone}`);
  if (oldName) text = text.replace(/साविक _+/, `साविक ${oldName}`);
  if (oldWard) text = text.replace(/(न\.पा\. वडा नं\. )_+/, `$1${oldWard}`);

  const field = (label, value, setValue, placeholder) => (
    <label style={{ marginBottom: 10 }}>
      {label}
      <input value={value} onChange={(e) => setValue(toNe(e.target.value))} placeholder={placeholder} />
    </label>
  );

  return (
    <div style={{ marginTop: 20 }}>
      <style>{printStyle}</style>
      {field(t("मिति (वि.सं.)", "Date (B.S.)"), date, setDate, "२०८३/०९/१७")}
      {field(t("फोन नम्बर", "Phone number"), phone, setPhone, "9800000000")}
      {serviceCode === "NAGARIKTA_SIFARIS" && (
        <>
          {field(t("साविक गा.वि.स. / न.पा.", "Old VDC / municipality"), oldName, setOldName, "")}
          {field(t("साविक वडा नं.", "Old ward number"), oldWard, setOldWard, "")}
        </>
      )}
      <pre className="letter print-letter">{text}</pre>
      <button type="button" onClick={() => window.print()}>
        {t("प्रिन्ट / PDF सेभ गर्नुहोस्", "Print / Save as PDF")}
      </button>
      <SubmitBox serviceCode={serviceCode} details={details} phone={toEn(phone)} />
    </div>
  );
}

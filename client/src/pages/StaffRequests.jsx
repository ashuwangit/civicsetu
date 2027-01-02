import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

export default function StaffRequests() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState("");

  // get the applications from the server
  async function load() {
    try {
      const res = await api.get("/staff/requests");
      setRequests(res.data);
    } catch {
      setError(t("सूची ल्याउन सकिएन।", "Could not load the list."));
    }
  }

  useEffect(() => {
    load();
  }, []);

  // type is "darta", "approve" or "chalani"
  async function register(id, type) {
    setError("");
    try {
      await api.post(`/staff/requests/${id}/${type}`);
    } catch {
      setError(t("दर्ता गर्न सकिएन।", "Could not register."));
    }
    load();
  }

  return (
    <div style={{ marginTop: 20 }}>
      <h2>{t("निवेदनहरू", "Applications")}</h2>
      {error && <p className="error">{error}</p>}
      {requests.map((r) => (
        <div key={r._id} style={{ borderTop: "1px solid #d5ddec", padding: "10px 0" }}>
          <strong>{r.applicantName}</strong>
          <br />
          {r.serviceId && t(r.serviceId.nameNe, r.serviceId.nameEn)}
          <br />
          <small>{r.token}</small>
          <details><summary>{t("निवेदन हेर्नुहोस्", "View letter")}</summary><pre className="letter">{r.nibedanText}</pre></details>
          <br />
          {r.dartaNo && <span>{t("दर्ता नं.", "Darta no.")} {r.dartaNo} </span>}
          {r.chalaniNo && <span>{t("चलानी नं.", "Chalani no.")} {r.chalaniNo}</span>}
          {r.status === "submitted" && user.role === "clerk" && (
            <button onClick={() => register(r._id, "darta")}>
              {t("दर्ता गर्नुहोस्", "Register Darta")}
            </button>
          )}
          {r.status === "darta_registered" && user.role === "admin" && (
            <button onClick={() => register(r._id, "approve")}>
              {t("कागजमा हस्ताक्षर भयो", "Paper signed")}
            </button>
          )}
          {r.status === "darta_registered" && user.role !== "admin" && (
            <p>{t("अध्यक्षको स्वीकृति पर्खँदै", "Waiting for approval")}</p>
          )}
          {r.status === "approved" && user.role === "clerk" && (
            <button onClick={() => register(r._id, "chalani")}>
              {t("चलानी गर्नुहोस्", "Issue Chalani")}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

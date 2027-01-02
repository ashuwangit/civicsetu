const crypto = require("crypto");
const Service = require("../models/Service");
const Request = require("../models/Request");
const { generateNibedan } = require("../services/ruleEngine");

const WARD = 2;

// Makes a token like CS-2083-W2-K7M2Q9
function makeToken() {
  const now = new Date();
  const afterNewYear = now.getMonth() > 3 || (now.getMonth() === 3 && now.getDate() >= 14);
  const bsYear = now.getFullYear() + (afterNewYear ? 57 : 56); // approximate
  const letters = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no 0, O, 1, I, L
  let random = "";
  for (let i = 0; i < 6; i++) random += letters[crypto.randomInt(letters.length)];
  return `CS-${bsYear}-W${WARD}-${random}`;
}

exports.createRequest = async (req, res, next) => {
  try {
    const { serviceCode, phone, details = {}, checkedDocs = [] } = req.body;

    // 1. Check the service
    const service = await Service.findOne({ code: String(serviceCode), isActive: true });
    if (!service) return res.status(400).json({ message: "Unknown service" });

    // 2. Check the details
    const needed = ["name", "address", "gender"];
    if (service.code === "NAGARIKTA_SIFARIS") needed.push("fatherName");
    else needed.push("childName", "birthDate");
    const missing = needed.some((k) => typeof details[k] !== "string" || !details[k].trim());
    if (missing) return res.status(400).json({ message: "Please fill all fields" });

    if (!/^\d{10}$/.test(phone)) {
      return res.status(400).json({ message: "Phone must be 10 digits" });
    }

    // 3. Check the documents
    const allTicked = service.requiredDocs
      .filter((d) => d.required)
      .every((d) => Array.isArray(checkedDocs) && checkedDocs.includes(d.key));
    if (!allTicked) return res.status(400).json({ message: "Tick all required documents" });

    // 4. Save
    const request = await Request.create({
      token: makeToken(),
      wardNo: WARD,
      serviceId: service._id,
      applicantName: details.name,
      phoneLast4: phone.slice(-4),
      docsChecked: service.requiredDocs.map((d) => ({
        key: d.key,
        confirmed: checkedDocs.includes(d.key),
      })),
      nibedanText: generateNibedan(service.code, { ...details, wardNo: WARD }),
      statusHistory: [{ status: "submitted" }],
    });

    res.status(201).json({ token: request.token });
  } catch (err) {
    next(err);
  }
};

// ---------- TRACKING (new part) ----------

// What the citizen should do next, for each status
function nextStep(status, service) {
  if (status === "submitted") {
    return {
      ne: "तपाईंको निवेदन प्राप्त भयो। दर्ता हुन पर्खनुहोस्।",
      en: "Your application is received. Please wait for Darta registration.",
    };
  }
  if (status === "darta_registered") {
    return {
      ne: "तपाईंको निवेदन दर्ता भयो। चलानी हुन पर्खनुहोस्।",
      en: "Your application is registered. Please wait for the Chalani.",
    };
  }
  if (status === "approved") {
    return {
      ne: "तपाईंको निवेदन स्वीकृत भयो। चलानी हुन पर्खनुहोस्।",
      en: "Your application is approved. Please wait for the Chalani.",
    };
  }
  return { ne: service.daoGuidanceNe, en: service.daoGuidanceEn };
}

// One message for every failure, so nobody can guess which part was wrong
const NOT_FOUND = "No application found. Check your token and phone digits.";

exports.trackRequest = async (req, res, next) => {
  try {
    // 1. Read the input
    const token = String(req.body?.token || "").trim().toUpperCase();
    const phoneLast4 = String(req.body?.phoneLast4 || "").trim();

    // 2. Find the application (both values must match)
    const request = await Request.findOne({ token, phoneLast4 }).populate("serviceId");
    if (!request) return res.status(404).json({ message: NOT_FOUND });

    // 3. Send only the status and next step (no name, no address)
    const step = nextStep(request.status, request.serviceId);
    res.json({ status: request.status, nextNe: step.ne, nextEn: step.en });
  } catch (err) {
    next(err);
  }
};
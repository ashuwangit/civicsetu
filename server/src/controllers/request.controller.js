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
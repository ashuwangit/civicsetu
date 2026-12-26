require("dotenv").config();
const mongoose = require("mongoose");
const Service = require("./models/Service");

const doc = (key, labelNe, labelEn) => ({ key, labelNe, labelEn });

const services = [
  {
    code: "NAGARIKTA_SIFARIS",
    nameNe: "नागरिकता सिफारिस",
    nameEn: "Citizenship Recommendation",
    requiredDocs: [
      doc("photos", "पासपोर्ट साइजको फोटो", "Passport-size photos"),
      doc("birthCert", "जन्म दर्ता प्रमाणपत्र", "Birth certificate"),
      doc("parentCitizenship", "आमा वा बुबाको नागरिकता प्रतिलिपि", "Copy of a parent's citizenship"),
    ],
    daoGuidanceNe: "वडाको सिफारिस लिएर जिल्ला प्रशासन कार्यालय जानुहोस्।",
    daoGuidanceEn: "Take the ward recommendation to the District Administration Office.",
  },
  {
    code: "JANMA_DARTA_SIFARIS",
    nameNe: "जन्म दर्ता सिफारिस",
    nameEn: "Birth Registration Recommendation",
    requiredDocs: [
      doc("birthProof", "अस्पतालको जन्म प्रमाण", "Hospital birth proof"),
      doc("parentCitizenship", "आमाबुबाको नागरिकता प्रतिलिपि", "Copies of parents' citizenship"),
      doc("marriageCert", "विवाह दर्ता प्रमाणपत्र", "Marriage registration certificate"),
    ],
    daoGuidanceNe: "वडा कार्यालयमा सम्पर्क गर्नुहोस्।",
    daoGuidanceEn: "Contact the ward office.",
  },
];

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  for (const s of services) {
    await Service.updateOne({ code: s.code }, s, { upsert: true });
    console.log("Saved:", s.code);
  }
  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
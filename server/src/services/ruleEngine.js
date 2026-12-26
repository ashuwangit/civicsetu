// Turns English digits into Nepali digits: 4 -> ४
const toNepali = (n) => String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[d]);

// RULE: choose the word from the gender
const childWord = (gender) => (gender === "female" ? "छोरी" : "छोरा");

// Top part, same in every letter
const header = (wardNo, subject) => `श्रीमान् वडा अध्यक्षज्यू,
वडा नं. ${toNepali(wardNo)} कार्यालय।

विषय: ${subject}

महोदय,`;

// Letter 1: citizenship
function nagarikta({ name, fatherName, gender, address, wardNo }) {
  return `${header(wardNo, "नागरिकता सिफारिस पाऊँ।")}
म वडा नं. ${toNepali(wardNo)}, ${address} निवासी श्री ${fatherName}को ${childWord(gender)} ${name} हुँ। मलाई नेपाली नागरिकता प्रमाणपत्र लिन वडाको सिफारिस आवश्यक भएकाले सिफारिस गरिदिनुहुन अनुरोध गर्दछु।

निवेदक,
${name}`;
}

// Letter 2: birth registration
function janmaDarta({ name, childName, gender, birthDate, address, wardNo }) {
  return `${header(wardNo, "जन्म दर्ता सिफारिस पाऊँ।")}
म वडा नं. ${toNepali(wardNo)}, ${address} निवासी ${name} हुँ। मेरो ${childWord(gender)} ${childName}को जन्म मिति ${toNepali(birthDate)} मा भएकाले जन्म दर्ताको लागि सिफारिस गरिदिनुहुन अनुरोध गर्दछु।

निवेदक,
${name}`;
}

// Which service uses which letter
const templates = {
  NAGARIKTA_SIFARIS: nagarikta,
  JANMA_DARTA_SIFARIS: janmaDarta,
};

function generateNibedan(serviceCode, details) {
  const template = templates[serviceCode];
  if (!template) throw new Error("Unknown service");
  return template(details);
}

module.exports = { generateNibedan };
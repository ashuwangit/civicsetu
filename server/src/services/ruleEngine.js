// Turns English digits into Nepali digits: 4 -> ४
const toNepali = (n) => String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[d]);

// RULE: choose the word from the gender
const childWord = (gender) => (gender === "female" ? "छोरी" : "छोरा");

// Your ward office
const PALIKA = "गढी गाउँपालिका";
const DISTRICT = "सुनसरी";
const PROVINCE = "कोशी";

// Letter 1: citizenship (the format used at the ward)
function nagarikta({ name, address, wardNo }) {
  const ward = toNepali(wardNo);
  return `मिति: २०८३ / ____ / ____

श्री वडा अध्यक्ष ज्यू,
${PALIKA},
वडा नं. ${ward} को कार्यालय,
${DISTRICT}, ${PROVINCE} प्रदेश।

विषय: नेपाली नागरिकताको प्रमाणपत्रको लागि सिफारिस पाउँ।

महोदय,
उपरोक्त सम्बन्धमा म निवेदक ${name} ${PALIKA} वडा नं. ${ward} (साविक ______________ गा.वि.स. / न.पा. वडा नं. ____), ${address} मा स्थायी बसोबास गर्दै आएको छु। मेरो उमेर १६ वर्ष पूरा भइसकेको र वंशजको नाताले नेपाली नागरिकताको प्रमाणपत्र लिन आवश्यक भएकोले देहायका कागजातहरू संलग्न राखी यो निवेदन पेश गरेको छु।

अतः जिल्ला प्रशासन कार्यालय, ${DISTRICT} बाट नेपाली नागरिकताको प्रमाणपत्र प्राप्त गर्नको लागि आवश्यक सिफारिस गरिदिनुहुन विनम्र अनुरोध गर्दछु।

संलग्न कागजातहरू:
१. जन्म दर्ता प्रमाणपत्रको प्रतिलिपि।
२. बुवा / आमाको नेपाली नागरिकताको प्रमाणपत्रको प्रतिलिपि।
३. शैक्षिक योग्यताको प्रमाणपत्रको प्रतिलिपि (भएमा)।
४. बसाइँसराइ दर्ता प्रमाणपत्रको प्रतिलिपि (बसाइँ सरी आएको भएमा)।
५. विवाह दर्ता प्रमाणपत्र र पतिको नागरिकताको प्रतिलिपि (विवाहित महिलाको हकमा)।
६. चालु आ.व. को मालपोत / एकीकृत सम्पत्ति कर तिरेको रसिद।

निवेदक:
दस्तखत: ........................................
नाम, थर: ${name}
ठेगाना: ${PALIKA}–${ward}, ${DISTRICT}
सम्पर्क नं.: ........................................`;
}

// Letter 2: birth registration
function janmaDarta({ name, childName, gender, birthDate, address, wardNo }) {
  return `श्रीमान् वडा अध्यक्षज्यू,
वडा नं. ${toNepali(wardNo)} कार्यालय।

विषय: जन्म दर्ता सिफारिस पाऊँ।

महोदय,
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

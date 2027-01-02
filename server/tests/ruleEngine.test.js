const { generateNibedan } = require("../src/services/ruleEngine");

const person = { name: "सीता", fatherName: "राम", address: "शान्ति टोल", wardNo: 4 };

test("citizenship letter has the name and tole", () => {
  const letter = generateNibedan("NAGARIKTA_SIFARIS", person);
  expect(letter).toContain("सीता");
  expect(letter).toContain("शान्ति टोल");
});

test("citizenship letter goes to the Ward Chair with Nepali ward number", () => {
  const letter = generateNibedan("NAGARIKTA_SIFARIS", person);
  expect(letter).toContain("श्री वडा अध्यक्ष ज्यू");
  expect(letter).toContain("वडा नं. ४");
});

test("birth letter has the child name and Nepali date", () => {
  const letter = generateNibedan("JANMA_DARTA_SIFARIS", {
    ...person, childName: "आरव", gender: "male", birthDate: "2083-05-10",
  });
  expect(letter).toContain("आरव");
  expect(letter).toContain("२०८३-०५-१०");
});

test("unknown service gives an error", () => {
  expect(() => generateNibedan("WRONG", person)).toThrow("Unknown service");
});

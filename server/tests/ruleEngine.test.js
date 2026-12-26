const { generateNibedan } = require("../src/services/ruleEngine");

const person = { name: "सीता", fatherName: "राम", address: "शान्ति टोल", wardNo: 4 };

test("female citizenship letter says छोरी", () => {
  const letter = generateNibedan("NAGARIKTA_SIFARIS", { ...person, gender: "female" });
  expect(letter).toContain("छोरी");
});

test("male citizenship letter says छोरा", () => {
  const letter = generateNibedan("NAGARIKTA_SIFARIS", { ...person, gender: "male" });
  expect(letter).toContain("छोरा");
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
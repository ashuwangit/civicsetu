const Counter = require("../models/Counter");

// Nepal's fiscal year starts on Shrawan 1 (about July 17)
function fiscalYear(date = new Date()) {
  const m = date.getMonth(); // 0 = January
  const started = m > 6 || (m === 6 && date.getDate() >= 17);
  const year = date.getFullYear() + (started ? 57 : 56); // approximate
  return `${year}/${String(year + 1).slice(-2)}`;
}

// Gives the next number: 1, 2, 3 ... never the same one twice
async function nextNumber(type, wardNo) {
  const fy = fiscalYear();
  const counter = await Counter.findOneAndUpdate(
    { _id: `${type}-W${wardNo}-${fy}` },
    { $inc: { seq: 1 }, $setOnInsert: { type, wardNo, fiscalYear: fy } },
    { upsert: true, returnDocument: "after" }
  );
  return counter.seq;
}

module.exports = { fiscalYear, nextNumber };

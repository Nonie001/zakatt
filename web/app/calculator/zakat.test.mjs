import assert from "node:assert/strict";
import { test } from "node:test";
import { crops, DEFAULTS, fitrah, fullHaul, keepChosen, livestock, parse, purePerGram, show, treasure, wealth } from "./zakat.ts";

// ราคาสมมุติสำหรับทดสอบเท่านั้น: 1,000 บาทต่อกรัม นิศอบ = 85,000 บาท
const base = { ...DEFAULTS, goldUnit: "gram", goldPrice: "1000", silverPrice: "10", priceDate: "2027-01-01T09:00", priceSource: "ทดสอบ", date: "2027-01-01", haul: "yes", dipped: "no" };
const run = (f, metals = [], fx = []) => wealth({ ...base, ...f }, metals, fx);
const gold = { kind: "gold", use: "save", weight: "10", unit: "g", method: "pure", purity: "96.5", price: "" };

test("ตัวอย่างในคู่มือได้ 6,500 บาท", () => {
  const r = run({ cash: "200,000", stockGoods: "30000", lent: "20000", debtDue: "40000", debtRule: "due" }, [{ ...gold, weight: "50", purity: "100" }]);
  assert.equal(show(r.net), "260,000.00");
  assert.equal(r.status, "due");
  assert.equal(show(r.zakat), "6,500.00");
});
test("เทียบนิศอบแบบเท่ากันถือว่าถึง และต่ำกว่าเล็กน้อยไม่ถึง", () => {
  assert.equal(show(run({ cash: "85000" }).zakat), "2,125.00");
  assert.equal(run({ cash: "84999.99" }).status, "below");
  assert.equal(run({ cash: "87000", weights: "87" }).status, "below");
  assert.equal(run({ cash: "5950", metal: "silver" }).status, "due");
});
test("หนี้มากกว่าทรัพย์สินได้ศูนย์ ไม่ติดลบ", () => assert.equal(run({ cash: "100", debtDue: "500", debtRule: "due" }).net, 0n));
test("หักหนี้ตามแนวที่เลือก และไม่หักดอกเบี้ย", () => {
  const d = { cash: "1000000", debtDue: "1", debtYear: "10", debtLong: "100", interest: "1000" };
  assert.deepEqual(["none", "due", "year", "all"].map((debtRule) => show(run({ ...d, debtRule }).debt, 0)), ["0", "1", "11", "111"]);
});
test("เฮาล์", () => {
  assert.equal(run({ cash: "1000000", haul: "no" }).status, "below");
  assert.equal(run({ cash: "1000000", dipped: "yes" }).status, "below");
  assert.equal(run({ cash: "1000000", dipped: "yes", haulRule: "ends" }).status, "due");
  assert.equal(run({ cash: "1000000", dipped: "zero", haulRule: "ends" }).status, "below");
  assert.equal(fullHaul("2026-01-01", "2026-12-15"), false);
  assert.equal(fullHaul("2026-01-01", "2026-12-25"), true);
});
test("ข้อมูลไม่ครบหรือผิดต้องไม่มียอดซะกาต", () => {
  for (const f of [{ goldPrice: "" }, { priceSource: " " }, { priceDate: "" }, { haul: "" }, { dipped: "" }, { bank: "-5" }, { bank: "12abc" }, { sharesLong: "100" }, { pension: "100" }]) {
    const r = run({ cash: "1000000", ...f });
    assert.equal(r.status, "incomplete", JSON.stringify(f));
    assert.equal(r.zakat, null);
  }
  assert.equal(run({ cash: "1000000" }, [{ ...gold, purity: "965" }]).status, "incomplete");
  assert.equal(run({ cash: "1000000" }, [], [{ code: "USD", amount: "10", rate: "" }]).status, "incomplete");
  assert.equal(run({}).status, "empty");
});
test("ทอง: คูณความบริสุทธิ์ครั้งเดียว และไม่คูณเมื่อใช้ราคารับซื้อคืน", () => {
  assert.equal(show(run({}, [gold]).gross), "9,650.00");
  assert.equal(show(run({}, [{ ...gold, unit: "bar", weight: "2", method: "buyback", price: "60000" }]).gross), "120,000.00");
  assert.equal(run({}, [{ ...gold, use: "worn" }]).gross, 0n);
  assert.equal(show(run({ jewelry: "include" }, [{ ...gold, use: "worn" }]).gross), "9,650.00");
  const f = { ...base, goldUnit: "bar965", goldPrice: "60000" };
  assert.equal(show(purePerGram(f, "gold")), "4,078.73");
  assert.equal(show(wealth(f, [{ ...gold, unit: "bar", weight: "1" }], []).gross), "60,000.00");
});
test("เตือนเมื่อราคาไม่ใช่ของวันประเมิน", () => assert.equal(run({ cash: "1", priceDate: "2026-12-01T09:00" }).warnings.length, 1));
test("ตัวเลขและการปัดเศษ", () => {
  assert.equal(show(parse("๑,๒๓๔.๕๖๕")), "1,234.57");
  assert.equal(show(parse("0.1") + parse("0.2"), 3), "0.300");
  for (const bad of ["", "-1", "1e5", "1.2.3", "abc"]) assert.equal(parse(bad), null);
});
test("เกษตร", () => {
  const c = { crop: "ข้าว", eligible: "yes", harvest: "2027-01-01", kg: "1000", nisabKg: "653", nisabSource: "ทดสอบ", water: "rain", price: "10" };
  assert.equal(show(crops(c).due), "100.00");
  assert.equal(show(crops({ ...c, water: "paid" }).baht), "500.00");
  assert.equal(crops({ ...c, kg: "652" }).status, "below");
  assert.equal(crops({ ...c, water: "mixed" }).status, "incomplete");
});
test("ปศุสัตว์ที่ขอบทุกช่วง", () => {
  const d = (s, n) => livestock(s, n).due;
  assert.equal(livestock("sheep", 39).reached, false);
  assert.match(d("sheep", 120), /1 ตัว/); assert.match(d("sheep", 121), /2 ตัว/); assert.match(d("sheep", 399), /3 ตัว/); assert.match(d("sheep", 400), /4 ตัว/); assert.match(d("sheep", 599), /5 ตัว/);
  assert.equal(livestock("cattle", 29).reached, false);
  assert.equal(d("cattle", 69), "ตะบีอ์ 2 ตัว"); assert.equal(d("cattle", 70), "ตะบีอ์ 1 ตัว และ มุซินนะฮ์ 1 ตัว");
  assert.equal(d("cattle", 120), "ตะบีอ์ 4 ตัว หรือ มุซินนะฮ์ 3 ตัว");
  assert.equal(livestock("camel", 4).reached, false); assert.match(d("camel", 24), /4 ตัว/); assert.match(d("camel", 25), /มะคอฎ/); assert.match(d("camel", 121), /ทุก 40/);
});
test("ฟิตเราะฮ์", () => {
  assert.equal(show(fitrah({ people: "4", each: "2.7", source: "ทดสอบ", mode: "food" }).total), "10.80");
  assert.equal(fitrah({ people: "2.5", each: "2.7", source: "x" }).total, null);
});

test("หมวดที่ไม่ได้เลือกไม่ถูกนำมารวม แม้เคยกรอกไว้", () => {
  const filled = { ...base, cash: "100000", stockGoods: "50000", debtDue: "30000", debtRule: "due" };
  assert.equal(show(wealth(keepChosen(filled, ["cash"]), [], []).net), "100,000.00");
  assert.equal(show(wealth(keepChosen(filled, ["cash", "business", "debt"]), [], []).net), "120,000.00");
});

test("รายได้ที่เหลือเก็บรวมกับทรัพย์สินอื่นก่อนเทียบนิศอบ", () => {
  assert.equal(run({ income: "50000" }).status, "below");
  assert.equal(show(run({ income: "50000", cash: "50000" }).zakat), "2,500.00");
});

test("สมบัติและแร่ใช้อัตราและเงื่อนไขตามมัซฮับ", () => {
  const find = { kind: "rikaz", material: "metal", value: "100,000", rule: "shafii", nisab: "yes" };
  assert.equal(show(treasure(find).due), "20,000.00");
  assert.equal(show(treasure({ ...find, kind: "mine" }).due), "2,500.00");
  assert.equal(treasure({ ...find, nisab: "no" }).status, "below");
  assert.equal(treasure({ ...find, nisab: "" }).status, "incomplete");
  assert.equal(treasure({ ...find, material: "other" }).status, "exempt");
  assert.equal(show(treasure({ ...find, kind: "mine", rule: "hanafi", nisab: "" }).due), "20,000.00");
  assert.equal(treasure({ ...find, kind: "mine", rule: "hanafi", material: "other" }).status, "ask");
});

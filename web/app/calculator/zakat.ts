// สูตรทั้งหมดของเครื่องคำนวณ ไม่มีราคาโลหะหรืออัตราแลกเปลี่ยนฝังไว้ในไฟล์นี้
// จำนวนเก็บเป็น BigInt ที่ทศนิยม 12 ตำแหน่ง เพื่อไม่ให้เกิดเศษคลาดเคลื่อนแบบ floating point
const ONE = 10n ** 12n;

/** คืน null เมื่อไม่ใช่จำนวนที่ไม่ติดลบ */
export function parse(text: string): bigint | null {
  const t = text.trim().replace(/[๐-๙]/g, (d) => String(d.charCodeAt(0) - 0x0e50)).replace(/,/g, "");
  const m = /^(\d{1,15})(?:\.(\d{1,12}))?$/.exec(t);
  return m && BigInt(m[1]) * ONE + BigInt((m[2] ?? "").padEnd(12, "0"));
}
const num = (text: string) => parse(text) ?? 0n;
const mul = (a: bigint, b: bigint) => (a * b + ONE / 2n) / ONE;
const div = (a: bigint, b: bigint) => (a * ONE + b / 2n) / b;
const pct = (a: bigint, percent: bigint) => mul(a, percent) / 100n;

/** ปัดครึ่งขึ้นตอนแสดงผลเท่านั้น */
export function show(v: bigint, digits = 2): string {
  const unit = 10n ** BigInt(12 - digits);
  const s = ((v + unit / 2n) / unit).toString().padStart(digits + 1, "0");
  const whole = s.slice(0, s.length - digits).replace(/\B(?=(\d{3})+$)/g, ",");
  return digits ? `${whole}.${s.slice(-digits)}` : whole;
}

const utc = (date: string) => new Date(`${date}T12:00:00Z`);
function hijriParts(date: string) {
  const parts = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { year: "numeric", month: "numeric", day: "numeric", timeZone: "UTC" }).formatToParts(utc(date));
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return [get("year"), get("month"), get("day")];
}
export const hijri = (date: string) =>
  new Intl.DateTimeFormat("th-u-ca-islamic-umalqura-nu-latn", { dateStyle: "long", timeZone: "UTC" }).format(utc(date));
export const thaiDate = (date: string) => new Intl.DateTimeFormat("th", { dateStyle: "long", timeZone: "UTC" }).format(utc(date));
/** ครบหนึ่งปีจันทรคติหรือยัง เทียบวันเดียวกันของปีฮิจเราะห์ถัดไป */
export function fullHaul(start: string, end: string) {
  const [y, m, d] = hijriParts(start);
  const [y2, m2, d2] = hijriParts(end);
  return (y2 - y - 1) * 10000 + (m2 - m) * 100 + (d2 - d) >= 0;
}

export type Form = Record<string, string>;
export type Row = Record<string, string>;
export type Line = { label: string; amount: bigint; note: string };

export const METAL = { gold: "ทอง", silver: "เงิน" } as Record<string, string>;
export const NISAB: Record<string, { gold: string; silver: string; label: string; source: string }> = {
  "85": { gold: "85", silver: "595", label: "ทอง 85 กรัม / เงิน 595 กรัม", source: "คิดจาก 1 ดีนาร์ = 4.25 กรัม และ 1 ดิรฮัม = 2.975 กรัม" },
  "87": { gold: "87.48", silver: "612.36", label: "ทอง 87.48 กรัม / เงิน 612.36 กรัม", source: "คิดจาก 1 ดีนาร์ = 4.374 กรัม และ 1 ดิรฮัม = 3.0618 กรัม (National Zakat Foundation)" },
};
// น้ำหนักตามสมาคมค้าทองคำ
export const UNIT: Record<string, { grams: string; label: string }> = {
  g: { grams: "1", label: "กรัม" },
  bar: { grams: "15.244", label: "บาททองคำแท่ง (15.244 กรัม)" },
  orn: { grams: "15.16", label: "บาททองรูปพรรณ (15.16 กรัม)" },
};
export const RULES: Record<string, Record<string, string>> = {
  jewelry: { exempt: "ไม่รวมเครื่องประดับที่ใช้จริงตามปกติ", include: "รวมเครื่องประดับทองและเงินทั้งหมด" },
  debtRule: {
    none: "ไม่หักหนี้",
    due: "หักเฉพาะเงินต้นที่ถึงกำหนดแล้ว",
    year: "หักเงินต้นที่ถึงกำหนด และงวดใน 12 เดือนจันทรคติข้างหน้า",
    all: "หักเงินต้นคงเหลือทั้งหมด รวมหนี้ระยะยาว",
  },
  haulRule: { continuous: "ต้องไม่ต่ำกว่านิศอบตลอดปี ถ้าต่ำให้เริ่มนับใหม่", ends: "ดูที่ต้นปีและปลายปี ถ้าระหว่างปีไม่เหลือศูนย์" },
};
export const DEFAULTS: Form = { metal: "gold", weights: "85", goldUnit: "bar965", jewelry: "exempt", debtRule: "none", haulRule: "continuous" };

/** ช่องของทรัพย์สินแต่ละหมวดที่ผู้ใช้เลือกได้ */
export const KIND_FIELDS: Record<string, string[]> = {
  cash: ["cash", "bank", "wallet"],
  income: ["income"],
  business: ["stockGoods", "bizCash", "bizDue", "property"],
  invest: ["sharesTrade", "sharesLong", "sharesPct", "sharesSource", "pension", "pensionType", "pensionAccess", "pensionPct"],
  crypto: ["coins", "tokens", "tokensOk"],
  lent: ["lent", "lentDoubt"],
  debt: ["debtDue", "debtYear", "debtLong", "interest"],
};

/** ตัดยอดของหมวดที่ไม่ได้เลือกออก ยอดที่ซ่อนอยู่จึงไม่ปนในผลคำนวณ */
export function keepChosen(f: Form, chosen: string[]): Form {
  const hidden = new Set(Object.entries(KIND_FIELDS).flatMap(([kind, fields]) => (chosen.includes(kind) ? [] : fields)));
  return Object.fromEntries(Object.entries(f).filter(([k]) => !hidden.has(k)));
}

/** ช่องเงินบาทที่รวมได้ตรง ๆ */
export const PLAIN: [key: string, label: string][] = [
  ["cash", "เงินสด"],
  ["bank", "เงินในบัญชีและเงินออม"],
  ["wallet", "กระเป๋าเงินดิจิทัล"],
  ["income", "รายได้และเงินเดือนที่เหลือเก็บ"],
  ["lent", "เงินที่ผู้อื่นค้างจ่ายและคาดว่าจะได้คืน"],
  ["stockGoods", "สินค้าคงคลังเพื่อขาย"],
  ["property", "อสังหาริมทรัพย์ที่ซื้อไว้ขาย"],
  ["bizCash", "เงินสดของกิจการ"],
  ["bizDue", "ลูกหนี้การค้าที่คาดว่าจะเก็บได้"],
  ["sharesTrade", "หุ้นและกองทุนที่ถือเพื่อซื้อขาย"],
  ["coins", "คริปโทที่เป็นเงินหรือถือไว้ขาย"],
];
const OTHER_NUMBERS: [string, string][] = [
  ["goldPrice", "ราคาทอง"], ["silverPrice", "ราคาเงิน"], ["lentDoubt", "เงินค้างจ่ายที่ไม่แน่นอน"],
  ["sharesLong", "มูลค่าหุ้นถือยาว"], ["sharesPct", "สัดส่วนของหุ้นถือยาว"], ["tokens", "โทเคนอื่น"],
  ["pension", "เงินเกษียณ"], ["pensionPct", "สัดส่วนของเงินเกษียณ"],
  ["debtDue", "หนี้ที่ถึงกำหนด"], ["debtYear", "ค่างวดใน 12 เดือน"], ["debtLong", "หนี้ระยะยาว"], ["interest", "ดอกเบี้ย"],
];
const HUNDRED = 100n * ONE;

export function purePerGram(f: Form, metal: string): bigint {
  if (metal === "silver") return num(f.silverPrice ?? "");
  const price = num(f.goldPrice ?? "");
  // ราคาประกาศของไทยเป็นทองแท่ง 96.5% ต่อบาททอง
  return f.goldUnit === "bar965" ? div(price, mul(num("15.244"), num("0.965"))) : price;
}

export function wealth(f: Form, metals: Row[], currencies: Row[]) {
  const v = (k: string) => num(f[k] ?? "");
  const missing: string[] = [];
  const warnings: string[] = [];
  const included: Line[] = [];
  const excluded: Line[] = [];
  const need = (ok: unknown, text: string) => { if (!ok && !missing.includes(text)) missing.push(text); };
  const number = (text: string | undefined, label: string, max?: bigint) => {
    if (!text) return;
    const n = parse(text);
    need(n !== null && (!max || n <= max), `แก้ช่อง “${label}” ให้เป็นตัวเลขตั้งแต่ 0${max ? " ถึง 100" : " ขึ้นไป"}`);
  };

  for (const [k, label] of [...PLAIN, ...OTHER_NUMBERS]) number(f[k], label, k.endsWith("Pct") ? HUNDRED : undefined);
  for (const [k, label] of PLAIN) if (v(k)) included.push({ label, amount: v(k), note: "ยอดที่กรอก" });

  currencies.forEach((c, i) => {
    const name = `เงินตราต่างประเทศ ${c.code || i + 1}`;
    number(c.amount, name);
    number(c.rate, `อัตราแลกเปลี่ยน ${c.code || i + 1}`);
    if (!num(c.amount ?? "")) return;
    need(num(c.rate ?? ""), `อัตราแลกเปลี่ยนของ${name}`);
    need(f.fxDate, "วันที่ของอัตราแลกเปลี่ยน");
    need(f.fxSource?.trim(), "แหล่งของอัตราแลกเปลี่ยน");
    included.push({ label: name, amount: mul(num(c.amount), num(c.rate ?? "")), note: `${c.amount} × ${c.rate || "?"} บาท` });
  });

  const used = new Set([f.metal]);
  metals.forEach((m, i) => {
    const name = `${METAL[m.kind]}รายการที่ ${i + 1}`;
    number(m.weight, `น้ำหนักของ${name}`);
    if (!num(m.weight ?? "")) return;
    let line: Line;
    if (m.method === "buyback") {
      number(m.price, `ราคารับซื้อคืนของ${name}`);
      need(num(m.price ?? ""), `ราคารับซื้อคืนของ${name}`);
      line = { label: name, amount: mul(num(m.weight), num(m.price ?? "")), note: `${m.weight} ${UNIT[m.unit].label} × ราคารับซื้อคืน ${m.price || "?"} บาท (ไม่คูณความบริสุทธิ์ซ้ำ)` };
    } else {
      used.add(m.kind);
      number(m.purity, `ความบริสุทธิ์ของ${name}`, HUNDRED);
      need(num(m.purity ?? ""), `ความบริสุทธิ์ของ${name}`);
      const price = purePerGram(f, m.kind);
      const grams = mul(num(m.weight), num(UNIT[m.unit].grams));
      line = { label: name, amount: mul(pct(grams, num(m.purity ?? "")), price), note: `${show(grams, 3)} กรัม × ${m.purity || "?"}% × ${show(price, 4)} บาทต่อกรัม` };
    }
    if (m.use === "worn" && f.jewelry === "exempt") excluded.push({ ...line, note: "เครื่องประดับที่ใช้จริง ไม่รวมตามแนวที่เลือก" });
    else included.push(line);
  });

  if (v("sharesLong")) {
    need(f.sharesPct, "สัดส่วนทรัพย์สินที่เข้าเกณฑ์ของหุ้นหรือกองทุนที่ถือยาว");
    need(f.sharesSource?.trim(), "แหล่งข้อมูลของสัดส่วนหุ้นหรือกองทุน");
    included.push({ label: "หุ้นและกองทุนที่ถือระยะยาว", amount: pct(v("sharesLong"), v("sharesPct")), note: `${show(v("sharesLong"))} × ${f.sharesPct || "?"}% (ที่มา: ${f.sharesSource || "ยังไม่ระบุ"})` });
  }
  if (v("pension")) {
    need(f.pensionAccess, "สิทธิถอนเงินบำนาญหรือกองทุนเกษียณ");
    if (f.pensionAccess === "no") excluded.push({ label: "เงินบำนาญหรือกองทุนเกษียณ", amount: v("pension"), note: "ยังเข้าถึงเงินไม่ได้ ควรถามผู้รู้ตามชนิดกองทุน" });
    else {
      need(f.pensionPct, "สัดส่วนทรัพย์สินที่เข้าเกณฑ์ของกองทุนเกษียณ");
      need(f.pensionType?.trim(), "ชนิดของกองทุนเกษียณ");
      included.push({ label: `เงินเกษียณ ${f.pensionType ?? ""}`.trim(), amount: pct(v("pension"), v("pensionPct")), note: `${show(v("pension"))} × ${f.pensionPct || "?"}%` });
    }
  }
  if (v("tokens")) {
    if (f.tokensOk === "yes") included.push({ label: "โทเคนที่ตรวจแล้วว่าเข้าเกณฑ์", amount: v("tokens"), note: "ผู้กรอกยืนยันประเภทแล้ว" });
    else excluded.push({ label: "โทเคนอื่น", amount: v("tokens"), note: "ยังไม่ยืนยันสิทธิและสินทรัพย์อ้างอิง" });
  }
  if (v("lentDoubt")) excluded.push({ label: "เงินค้างจ่ายที่ไม่แน่นอน", amount: v("lentDoubt"), note: "ยังไม่รวม ให้พิจารณาเมื่อได้รับเงินคืน" });

  const level = ["none", "due", "year", "all"].indexOf(f.debtRule);
  const deducted: Line[] = [];
  const kept: Line[] = [];
  ([["debtDue", "เงินต้นที่ถึงกำหนดแล้ว"], ["debtYear", "ค่างวดเงินต้นใน 12 เดือน"], ["debtLong", "เงินต้นระยะยาวส่วนที่เหลือ"]] as const).forEach(([k, label], i) => {
    if (v(k)) (i < level ? deducted : kept).push({ label, amount: v(k), note: i < level ? "หักตามแนวที่เลือก" : "ไม่หักตามแนวที่เลือก" });
  });
  if (v("interest")) kept.push({ label: "ดอกเบี้ย", amount: v("interest"), note: "ไม่หักอัตโนมัติ ต้องพิจารณาแยกจากเงินต้น" });

  const sum = (lines: Line[]) => lines.reduce((t, l) => t + l.amount, 0n);
  const gross = sum(included);
  const debt = sum(deducted);
  const net = gross > debt ? gross - debt : 0n;

  for (const m of used) need(purePerGram(f, m), `ราคา${METAL[m]}ในวันประเมิน`);
  need(f.priceDate, "วันและเวลาของราคาโลหะ");
  need(f.priceSource?.trim(), "แหล่งของราคาโลหะ");
  need(f.date, "วันประเมิน");
  need(f.haul, "คำตอบเรื่องครบเฮาล์");
  if (f.haul === "date") need(f.start, "วันที่ทรัพย์สินเริ่มถึงนิศอบ");
  if (f.priceDate && f.date && f.priceDate.slice(0, 10) !== f.date) warnings.push("ราคาโลหะไม่ใช่ของวันประเมิน ควรอัปเดตราคาก่อนใช้ผลนี้");
  if (sum(currencies.map((c) => ({ label: "", note: "", amount: num(c.amount ?? "") }))) && f.fxDate && f.date && f.fxDate !== f.date) warnings.push("อัตราแลกเปลี่ยนไม่ใช่ของวันประเมิน ควรอัปเดตก่อนใช้ผลนี้");
  if (f.debtRule === "all" && v("debtLong")) warnings.push("คุณเลือกหักหนี้ระยะยาวทั้งหมด ซึ่งลดยอดได้มาก ควรยืนยันแนวนี้กับผู้รู้");

  const price = purePerGram(f, f.metal);
  const nisab = mul(num(NISAB[f.weights][f.metal as "gold" | "silver"]), price);

  let haul: boolean | null = f.haul === "yes" ? true : f.haul === "no" ? false : f.haul === "date" && f.start && f.date ? fullHaul(f.start, f.date) : null;
  if (haul) {
    need(f.dipped, "คำตอบว่าระหว่างปีทรัพย์สินเคยต่ำกว่านิศอบหรือไม่");
    if (f.dipped === "zero" || (f.dipped === "yes" && f.haulRule === "continuous")) haul = false;
  }

  const status = !included.length && !excluded.length ? "empty" as const
    : haul === false ? "below" as const
    : missing.length ? "incomplete" as const
    : net < nisab || !net ? "below" as const : "due" as const;
  const zakat = status === "due" ? mul(net, num("0.025")) : null;
  return { status, missing, warnings, included, excluded, deducted, kept, gross, debt, net, price, nisab, haul, zakat };
}

export const RATE: Record<string, string> = { rain: "10", paid: "5" };
export function crops(f: Form) {
  const missing: string[] = [];
  const n = (k: string) => parse(f[k] ?? "");
  const need = (ok: unknown, text: string) => { if (!ok) missing.push(text); };
  need(f.crop?.trim(), "ชนิดผลผลิต");
  need(f.eligible, "คำตอบว่าผลผลิตนี้เข้าเกณฑ์หรือไม่");
  need(f.harvest, "วันที่เก็บเกี่ยว");
  need(n("kg"), "น้ำหนักผลผลิตเป็นกิโลกรัม");
  need(n("nisabKg"), "น้ำหนักของ 5 วะสักที่ใช้");
  need(f.nisabSource?.trim(), "แหล่งของการแปลง 5 วะสัก");
  need(f.water, "วิธีให้น้ำ");
  const rateText = f.water === "mixed" ? f.mixRate ?? "" : RATE[f.water] ?? "";
  const rate = parse(rateText);
  if (f.water === "mixed") {
    need(rate && rate >= 5n * ONE && rate <= 10n * ONE, "อัตราของการให้น้ำแบบผสม (5 ถึง 10%)");
    need(f.mixSource?.trim(), "หลักเกณฑ์ที่ใช้กำหนดอัตราแบบผสม");
  }
  if (f.price) need(n("price") !== null, "ราคาต่อกิโลกรัมที่เป็นตัวเลข");
  const kg = n("kg") ?? 0n;
  const status = f.eligible === "no" ? "below" as const : missing.length ? "incomplete" as const : kg < n("nisabKg")! || !kg ? "below" as const : "due" as const;
  const due = status === "due" ? pct(kg, rate!) : null;
  return { status, missing, kg, nisab: n("nisabKg") ?? 0n, rateText, due, baht: due && n("price") ? mul(due, n("price")!) : null };
}

export const BANDS: Record<string, [from: number, to: number | null, due: string][]> = {
  sheep: [[1, 39, "ไม่ถึงเกณฑ์"], [40, 120, "แพะหรือแกะ 1 ตัว"], [121, 200, "แพะหรือแกะ 2 ตัว"], [201, 399, "แพะหรือแกะ 3 ตัว"], [400, null, "ทุก 100 ตัวเต็ม จ่าย 1 ตัว"]],
  cattle: [[1, 29, "ไม่ถึงเกณฑ์"], [30, 39, "ตะบีอ์ 1 ตัว (ลูกวัวอายุราว 1 ปีเต็ม)"], [40, 59, "มุซินนะฮ์ 1 ตัว (วัวอายุราว 2 ปีเต็ม)"], [60, null, "ตะบีอ์ทุก 30 ตัว และมุซินนะฮ์ทุก 40 ตัว"]],
  camel: [[1, 4, "ไม่ถึงเกณฑ์"], [5, 9, "แพะหรือแกะ 1 ตัว"], [10, 14, "แพะหรือแกะ 2 ตัว"], [15, 19, "แพะหรือแกะ 3 ตัว"], [20, 24, "แพะหรือแกะ 4 ตัว"],
    [25, 35, "บินต์มะคอฎ 1 ตัว (อูฐเมียอายุ 1 ปีเต็ม)"], [36, 45, "บินต์ละบูน 1 ตัว (อูฐเมียอายุ 2 ปีเต็ม)"], [46, 60, "ฮิกเกาะฮ์ 1 ตัว (อูฐเมียอายุ 3 ปีเต็ม)"],
    [61, 75, "ญะซะอะฮ์ 1 ตัว (อูฐเมียอายุ 4 ปีเต็ม)"], [76, 90, "บินต์ละบูน 2 ตัว"], [91, 120, "ฮิกเกาะฮ์ 2 ตัว"], [121, null, "บินต์ละบูนทุก 40 ตัว และฮิกเกาะฮ์ทุก 50 ตัว"]],
};
/** ผลอ้างอิงจากตาราง ไม่ใช่ยอดที่ต้องส่งมอบ */
export function livestock(species: string, count: number) {
  const index = BANDS[species].findIndex(([from, to]) => count >= from && (to === null || count <= to));
  let due = BANDS[species][index]?.[2] ?? "ไม่ถึงเกณฑ์";
  if (species === "sheep" && count >= 400) due = `แพะหรือแกะ ${Math.floor(count / 100)} ตัว`;
  if (species === "cattle" && count >= 60) {
    const tens = Math.floor(count / 10);
    const ways: string[] = [];
    for (let b = 0; b * 4 <= tens; b++) if ((tens - b * 4) % 3 === 0) {
      const a = (tens - b * 4) / 3;
      ways.push([a && `ตะบีอ์ ${a} ตัว`, b && `มุซินนะฮ์ ${b} ตัว`].filter(Boolean).join(" และ "));
    }
    due = ways.join(" หรือ ");
  }
  return { index, due, reached: index > 0 };
}

export function fitrah(f: Form) {
  const people = /^\d{1,4}$/.test((f.people ?? "").trim()) ? BigInt(f.people.trim()) : 0n;
  const each = parse(f.each ?? "");
  const missing: string[] = [];
  if (!people) missing.push("จำนวนคนเป็นเลขจำนวนเต็ม");
  if (!each) missing.push(f.mode === "money" ? "จำนวนเงินต่อคน" : "น้ำหนักอาหารหลักต่อคน");
  if (!f.source?.trim()) missing.push("ประกาศหรือแนวทางที่ใช้");
  return { missing, total: missing.length ? null : people * each! };
}

type TreasureRule = { rate: string; nisab: boolean; metalsOnly: boolean };
/** ริกาซและแร่ในแต่ละมัซฮับ metalsOnly คือคิดเฉพาะทองและเงิน */
export const TREASURE: Record<string, { label: string; rikaz: TreasureRule; mine: TreasureRule }> = {
  shafii: { label: "ชาฟิอี", rikaz: { rate: "20", nisab: true, metalsOnly: true }, mine: { rate: "2.5", nisab: true, metalsOnly: true } },
  hanafi: { label: "ฮะนะฟี", rikaz: { rate: "20", nisab: false, metalsOnly: false }, mine: { rate: "20", nisab: false, metalsOnly: false } },
  maliki: { label: "มาลิกี", rikaz: { rate: "20", nisab: false, metalsOnly: false }, mine: { rate: "2.5", nisab: true, metalsOnly: true } },
  hanbali: { label: "ฮัมบะลี", rikaz: { rate: "20", nisab: false, metalsOnly: false }, mine: { rate: "2.5", nisab: true, metalsOnly: false } },
};

export function treasure(f: Form) {
  const rule = TREASURE[f.rule][f.kind === "mine" ? "mine" : "rikaz"];
  const value = parse(f.value ?? "");
  const missing = [
    !f.kind && "ประเภทของสิ่งที่พบ", !f.material && "ชนิดของทรัพย์", !value && "มูลค่าเป็นบาท", rule.nisab && !f.nisab && "คำตอบเรื่องถึงนิศอบ",
  ].filter((x): x is string => Boolean(x));
  // ฮะนะฟีเห็นต่างกันเองว่าแร่ที่ไม่ใช่โลหะต้องจ่ายหรือไม่ จึงไม่ออกยอดให้
  const status = f.kind && f.material === "other" && rule.metalsOnly ? "exempt" as const
    : f.rule === "hanafi" && f.kind === "mine" && f.material === "other" ? "ask" as const
    : missing.length ? "incomplete" as const
    : rule.nisab && f.nisab === "no" ? "below" as const : "due" as const;
  return { rule, status, missing, value, due: status === "due" ? pct(value!, num(rule.rate)) : null };
}

// 成绩单表格规格：年级/性别文案、项目分类与排序、版式常量

export const GRADE_CN = ["一", "二", "三", "四", "五", "六"];

export const BANDS = [
  { key: "12", label: "1-2年级", grades: [1, 2] },
  { key: "34", label: "3-4年级", grades: [3, 4] },
  { key: "56", label: "5-6年级", grades: [5, 6] },
];

export function gradeName(grade) {
  return GRADE_CN[grade - 1] ?? `${grade}`;
}

export function genderName(gender) {
  return gender === 1 ? "男" : "女";
}

/** 项目分类：田赛跳类 / 投掷类 / 径赛 / 接力 */
export function classifyEvent(item) {
  const name = String(item ?? "");
  if (!name) return "other";
  if (name.includes("接力")) return "relay";
  if (name.includes("跳")) return "jump";
  if (name.includes("掷") || name.includes("投") || name.includes("球")) return "throw";
  if (name.includes("米")) return "track";
  return "other";
}

const TYPE_ORDER = { jump: 0, throw: 1, track: 2, other: 3, relay: 4 };

/** 项目排序：跳类 → 投掷 → 径赛（按距离） → 其它 → 接力 */
export function eventOrder(item) {
  const type = classifyEvent(item);
  const distance = Number(String(item).match(/(\d+)\s*米/)?.[1] ?? 0);
  return [TYPE_ORDER[type] ?? TYPE_ORDER.other, distance, String(item)];
}

export function compareEvent(a, b) {
  const [ta, da, na] = eventOrder(a);
  const [tb, db, nb] = eventOrder(b);
  if (ta !== tb) return ta - tb;
  if (da !== db) return da - db;
  return na.localeCompare(nb, "zh-Hans-CN");
}

/** sheet 标题（表内第一行） */
export function sheetTitle(grade, gender, item) {
  if (classifyEvent(item) === "relay") {
    return `${gradeName(grade)}${item}决赛成绩单`;
  }
  const final = classifyEvent(item) === "track" ? "决赛" : "";
  return `${gradeName(grade)}${genderName(gender)}${item}${final}成绩单`;
}

/** sheet 标签名：不含 Excel 非法字符，且不超过 31 字符 */
export function sheetName(grade, gender, item) {
  const raw =
    classifyEvent(item) === "relay"
      ? `${gradeName(grade)}${item}`
      : `${gradeName(grade)}${genderName(gender)}${item}`;
  return raw.replace(/[:\\/?*[\]]/g, "·").slice(0, 31);
}

/** 计分注释 */
export const SCORE_NOTE_INDIVIDUAL = "9、7、6、5、4、3、2、1";
export const SCORE_NOTE_RELAY = "8、4、2";

export const LAYOUT = {
  titleFont: { name: "黑体", size: 14 },
  bodyFont: { name: "仿宋", size: 14 },
  rowHeight: 18.75,
  borderColor: "FF000000",
  columnWidth: {
    index: 9,
    number: 9,
    name: 9,
    attempt: 9,
    best: 11.25,
    rank: 10.78,
  },
};

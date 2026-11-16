// 生成成绩单工作簿（xlsx）：田赛 / 投掷 / 径赛 / 接力 四类版式
import ExcelJS from "exceljs";
import { collectBandSheets } from "./data.js";
import {
  LAYOUT,
  SCORE_NOTE_INDIVIDUAL,
  SCORE_NOTE_RELAY,
  gradeName,
} from "./spec.js";

const XLSX_MIME =
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
const LANE_CN = ["一", "二", "三", "四", "五", "六"];

const BORDER_SIDE = { style: "thin", color: { argb: LAYOUT.borderColor } };
const BORDER_ALL = {
  top: BORDER_SIDE,
  left: BORDER_SIDE,
  bottom: BORDER_SIDE,
  right: BORDER_SIDE,
};

function setupSheet(wb, name, columnWidths) {
  const ws = wb.addWorksheet(name, {
    views: [{ showGridLines: false }],
  });
  ws.pageSetup.paperSize = 9; // A4
  ws.pageSetup.orientation = "portrait";
  ws.pageSetup.fitToPage = true;
  ws.pageSetup.fitToWidth = 1;
  ws.pageSetup.fitToHeight = 0; // 高度按内容自动分页
  ws.pageSetup.horizontalCentered = true;
  ws.pageSetup.margins = { left: 0.75, right: 0.75, top: 1, bottom: 1, header: 0.3, footer: 0.3 };

  columnWidths.forEach((width, index) => {
    ws.getColumn(index + 1).width = width;
  });
  return ws;
}

function writeCell(ws, row, col, value, isTitle = false) {
  const cell = ws.getCell(row, col);
  if (value !== undefined && value !== null && value !== "") {
    cell.value = value;
  }
  cell.font = isTitle ? { ...LAYOUT.titleFont } : { ...LAYOUT.bodyFont };
  cell.alignment = { vertical: "middle", horizontal: "center", wrapText: false };
  ws.getRow(row).height = LAYOUT.rowHeight;
  return cell;
}

function applyBorder(ws, fromRow, fromCol, toRow, toCol) {
  for (let row = fromRow; row <= toRow; row++) {
    for (let col = fromCol; col <= toCol; col++) {
      ws.getCell(row, col).border = BORDER_ALL;
    }
  }
}

function writeTitle(ws, text, lastCol) {
  ws.mergeCells(1, 1, 1, lastCol);
  writeCell(ws, 1, 1, text, true);
  ws.getRow(1).height = 22;
}

/** 前八名 / 前三名 计分区块 */
function writeResultBlock(ws, startRow, label, note, rowCount) {
  writeCell(ws, startRow, 1, label);
  writeCell(ws, startRow, 2, "号码");
  writeCell(ws, startRow, 3, "姓名");
  writeCell(ws, startRow, 4, "班级");
  ws.mergeCells(startRow, 5, startRow, 7);
  writeCell(ws, startRow, 5, "团体积分");
  writeCell(ws, startRow, 6, "");
  writeCell(ws, startRow, 7, "");

  for (let i = 1; i <= rowCount; i++) {
    const row = startRow + i;
    writeCell(ws, row, 1, "");
    writeCell(ws, row, 2, "");
    writeCell(ws, row, 3, "");
    writeCell(ws, row, 4, "");
    ws.mergeCells(row, 5, row, 7);
    writeCell(ws, row, 5, i === 1 ? note : "");
    writeCell(ws, row, 6, "");
    writeCell(ws, row, 7, "");
  }
}

/** 田赛（跳类 / 投掷类）：号码、姓名、三次试跳/试投、最好成绩、排名 */
function buildIndividualSheet(wb, sheet) {
  const isThrow = sheet.type === "throw";
  const lastCol = 7;
  const ws = setupSheet(wb, sheet.name, [9, 9, 9, 9, 9, 11.25, 10.78]);

  writeTitle(ws, sheet.title, lastCol);

  const suffix = isThrow ? "投" : "跳";
  ["号码", "姓名", `第一${suffix}`, `第二${suffix}`, `第三${suffix}`, "最好成绩", "排名"].forEach(
    (text, index) => writeCell(ws, 2, index + 1, text)
  );

  let row = 3;
  for (const student of sheet.students) {
    writeCell(ws, row, 1, student.number);
    writeCell(ws, row, 2, String(student.name ?? "").trim());
    for (let col = 3; col <= lastCol; col++) writeCell(ws, row, col, "");
    row++;
  }

  const blockStart = row + 1;
  writeResultBlock(ws, blockStart, "前八名", SCORE_NOTE_INDIVIDUAL, 8);
  applyBorder(ws, 1, 1, blockStart + 8, lastCol);
  return ws;
}

/** 径赛：三道一组，每组包含「第N组 / 成绩 / 排名」三行 */
function buildTrackSheet(wb, sheet) {
  const lanes = 3;
  const lastCol = 1 + lanes * 2;
  const ws = setupSheet(wb, sheet.name, Array.from({ length: lastCol }, () => 9));

  writeTitle(ws, sheet.title, lastCol);

  writeCell(ws, 2, 1, "");
  for (let lane = 0; lane < lanes; lane++) {
    const col = 2 + lane * 2;
    ws.mergeCells(2, col, 2, col + 1);
    writeCell(ws, 2, col, `第${LANE_CN[lane]}道`);
    writeCell(ws, 2, col + 1, "");
  }

  writeCell(ws, 3, 1, "组序");
  for (let lane = 0; lane < lanes; lane++) {
    writeCell(ws, 3, 2 + lane * 2, "号码");
    writeCell(ws, 3, 3 + lane * 2, "姓名");
  }

  let row = 4;
  sheet.races.forEach((race, index) => {
    writeCell(ws, row, 1, `第${index + 1}组`);
    for (let lane = 0; lane < lanes; lane++) {
      const person = race[lane];
      writeCell(ws, row, 2 + lane * 2, person ? person.number : "");
      writeCell(ws, row, 3 + lane * 2, person ? String(person.name ?? "").trim() : "");
    }
    for (const text of ["成绩", "排名"]) {
      row++;
      writeCell(ws, row, 1, text);
      for (let col = 2; col <= lastCol; col++) writeCell(ws, row, col, "");
    }
    row++;
  });

  const blockStart = row + 1;
  writeResultBlock(ws, blockStart, "前八名", SCORE_NOTE_INDIVIDUAL, 8);
  applyBorder(ws, 1, 1, blockStart + 8, lastCol);
  return ws;
}

/** 接力：按班级排道，单组比赛 */
function buildRelaySheet(wb, sheet) {
  const lanes = Math.max(1, Math.min(sheet.classes.length, 6));
  const lastCol = 1 + lanes * 2;
  const ws = setupSheet(wb, sheet.name, Array.from({ length: lastCol }, () => 9));

  writeTitle(ws, sheet.title, lastCol);

  writeCell(ws, 2, 1, "");
  for (let lane = 0; lane < lanes; lane++) {
    const col = 2 + lane * 2;
    ws.mergeCells(2, col, 2, col + 1);
    writeCell(ws, 2, col, `第${LANE_CN[lane]}道`);
    writeCell(ws, 2, col + 1, "");
  }

  writeCell(ws, 3, 1, "组序");
  for (let lane = 0; lane < lanes; lane++) {
    ws.mergeCells(3, 2 + lane * 2, 3, 3 + lane * 2);
    writeCell(ws, 3, 2 + lane * 2, "班级");
    writeCell(ws, 3, 3 + lane * 2, "");
  }

  writeCell(ws, 4, 1, "第一组");
  for (let lane = 0; lane < lanes; lane++) {
    const cnum = sheet.classes[lane];
    ws.mergeCells(4, 2 + lane * 2, 4, 3 + lane * 2);
    writeCell(ws, 4, 2 + lane * 2, cnum ? `${gradeName(sheet.grade)}（${cnum}）班` : "");
    writeCell(ws, 4, 3 + lane * 2, "");
  }

  for (const [offset, text] of [
    [5, "成绩"],
    [6, "排名"],
  ]) {
    writeCell(ws, offset, 1, text);
    for (let col = 2; col <= lastCol; col++) writeCell(ws, offset, col, "");
  }

  writeResultBlock(ws, 8, "前三名", SCORE_NOTE_RELAY, 3);
  applyBorder(ws, 1, 1, 11, lastCol);
  return ws;
}

/**
 * 生成一个年级组的成绩单工作簿
 * @param {{key:string,label:string,grades:number[]}} band
 * @param {string} prefix 文件名前缀（可空）
 */
export async function buildWorkbook(band, prefix = "") {
  const sheets = collectBandSheets(band.grades);

  if (sheets.length === 0) {
    throw new Error(`${band.label} 没有可生成的比赛项目`);
  }

  const wb = new ExcelJS.Workbook();
  wb.creator = "运动会秩序册生成系统";

  const usedNames = new Map();
  for (const sheet of sheets) {
    let name = sheet.name;
    const count = usedNames.get(name) ?? 0;
    usedNames.set(name, count + 1);
    if (count > 0) name = `${sheet.name.slice(0, 27)}(${count + 1})`;

    const target = { ...sheet, name };
    if (target.type === "track") buildTrackSheet(wb, target);
    else if (target.type === "relay") buildRelaySheet(wb, target);
    else buildIndividualSheet(wb, target);
  }

  const buffer = await wb.xlsx.writeBuffer();
  return {
    blob: new Blob([buffer], { type: XLSX_MIME }),
    fileName: `${prefix}${band.label}成绩单.xlsx`,
    sheetCount: sheets.length,
  };
}

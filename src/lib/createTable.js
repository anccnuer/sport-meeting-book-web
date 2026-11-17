import {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, AlignmentType, BorderStyle, TableLayoutType
} from 'docx';
import { saveAs } from 'file-saver';

const TABLE_WIDTH = 9026;
const NUMBER_WIDTH = 700;
const ATHLETE_PATTERN = /^(\d{4})\s+(.+)$/;

// ====================== 内部私有方法 ======================
/** 解析“号码 姓名”条目，非运动员内容返回 null */
const _parseAthlete = (value) => {
  const match = String(value ?? "").match(ATHLETE_PATTERN);
  if (!match) return null;
  const name = match[2].trim();
  return name ? { number: match[1], name } : null;
};

/** 单个单元格 */
const _cell = (text, width, alignment = AlignmentType.CENTER, columnSpan = 1) => new TableCell({
  width: { size: width, type: WidthType.DXA },
  columnSpan,
  children: [new Paragraph({
    alignment,
    children: [new TextRun(String(text ?? ""))]
  })]
});

/** 单行数据生成表格行：运动员条目拆为号码/姓名两列，其余跨两列 */
const _row = (cellTexts, pairWidth, numberWidth) => {
  const nameWidth = pairWidth - numberWidth;
  const children = [];
  for (const cellText of cellTexts) {
    const athlete = _parseAthlete(cellText);
    if (athlete) {
      children.push(_cell(athlete.number, numberWidth, AlignmentType.CENTER));
      children.push(_cell(athlete.name, nameWidth, AlignmentType.LEFT));
    } else {
      children.push(_cell(cellText ?? "", pairWidth, AlignmentType.CENTER, 2));
    }
  }
  return new TableRow({ children });
};

/** 一维数组按列数切割为二维行数据 */
const _splitToRows = (data, columnCount) => {
  const rows = [];
  for (let i = 0; i < data.length; i += columnCount) {
    const row = data.slice(i, i + columnCount);
    // 末尾不足列数自动补空，保证每行列数一致
    while (row.length < columnCount) {
      row.push('');
    }
    rows.push(row);
  }
  return rows;
};

// ====================== 对外暴露 API ======================
/** 表格前置标题文本 */
export const title = (text, bold = true) => new Paragraph({
  children: [new TextRun({ text, bold, size: 24 })]
});

/** 空行（表格之间分隔用） */
export const emptyLine = () => new Paragraph({ children: [] });

/** 简单标签文本（非加粗，用于男/女标签） */
export const label = (text) => new Paragraph({
  children: [new TextRun({ text, bold: false, size: 22 })]
});

/**
 * 通用无表头表格
 * @param {Array} data 一维数据数组，如 ['a','b','c','d','e']
 * @param {number} columnCount 列数，默认 5 列
 */
export const table = (data, columnCount = 5) => {
  const count = Math.max(1, columnCount);
  const pairWidth = Math.floor(TABLE_WIDTH / count);
  const numberWidth = Math.min(NUMBER_WIDTH, Math.floor(pairWidth / 2));
  const columnWidths = [];
  for (let i = 0; i < count; i++) {
    columnWidths.push(numberWidth, pairWidth - numberWidth);
  }
  columnWidths[columnWidths.length - 1] += TABLE_WIDTH - pairWidth * count;

  const rowDataList = _splitToRows(data, count);
  const rows = rowDataList.map(row => _row(row, pairWidth, numberWidth));

  return new Table({
    width: { size: TABLE_WIDTH, type: WidthType.DXA },
    columnWidths,
    layout: TableLayoutType.FIXED,
    // 全透明无边框
    borders: {
      top: { style: BorderStyle.NIL },
      bottom: { style: BorderStyle.NIL },
      left: { style: BorderStyle.NIL },
      right: { style: BorderStyle.NIL },
      insideHorizontal: { style: BorderStyle.NIL },
      insideVertical: { style: BorderStyle.NIL },
    },
    rows
  });
};

/** 导出 Word */
export const exportWord = async (blocks, fileName = '导出文档') => {
  const doc = new Document({
    sections: [{ children: blocks }]
  });
  const blob = await Packer.toBlob(doc);
  saveAs(blob, `${fileName}.docx`);
};

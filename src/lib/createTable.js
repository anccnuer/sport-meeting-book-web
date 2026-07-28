import {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, AlignmentType, BorderStyle
} from 'docx';
import { saveAs } from 'file-saver';

// ====================== 内部私有方法 ======================
/** 单个单元格 */
const _cell = (text) => new TableCell({
  width: { size: 1200, type: WidthType.DXA },
  children: [new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new TextRun(String(text))]
  })]
});

/** 单行数据生成表格行 */
const _row = (cellTexts) => new TableRow({
  children: cellTexts.map(t => _cell(t))
});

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
  const rowDataList = _splitToRows(data, columnCount);
  const rows = rowDataList.map(row => _row(row));

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    // 按列数自动生成列配置
    columns: Array.from({ length: columnCount }, () => ({ size: 1200, type: WidthType.DXA })),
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

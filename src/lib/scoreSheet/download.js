// 成绩单下载：按年级组分别生成并保存，懒加载 exceljs
import { saveAs } from "file-saver";

const cache = new Map();
let version = 0;

/** 重新上传数据后调用，清空已生成的工作簿 */
export function invalidateScoreSheetCache() {
  version += 1;
  cache.clear();
}

function sanitizePrefix(prefix) {
  return String(prefix ?? "").replace(/[<>:"/\\|?*]/g, "").trim();
}

/**
 * 下载一个年级组的成绩单
 * @param {{key:string,label:string,grades:number[]}} band
 * @param {string} prefix 文件名前缀
 * @returns {Promise<{fileName:string,sheetCount:number}>}
 */
export async function downloadScoreSheet(band, prefix = "") {
  const key = `${version}:${band.key}`;
  let built = cache.get(key);

  if (!built) {
    const { buildWorkbook } = await import("./build.js");
    built = await buildWorkbook(band);
    cache.set(key, built);
  }

  const fileName = `${sanitizePrefix(prefix)}${band.label}成绩单.xlsx`;
  saveAs(built.blob, fileName);
  return { fileName, sheetCount: built.sheetCount };
}

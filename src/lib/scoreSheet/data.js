// 从 students 表组装每个年级组的成绩单 sheet 描述
import { findData, groupIntoRaces } from "../tools.js";
import { classifyEvent, compareEvent, sheetName, sheetTitle } from "./spec.js";

function loadStudents(grades) {
  const gradeList = grades.join(", ");
  // 报名表右侧多余列可能解析出 item 为空的行，统一过滤
  return findData(
    `SELECT number, name, grade, cnum, gender, item FROM students WHERE grade IN (${gradeList})`
  ).filter(row => typeof row.item === "string" && row.item.trim() !== "");
}

function groupByGradeAndItem(rows) {
  const byGrade = new Map();
  for (const row of rows) {
    if (!byGrade.has(row.grade)) byGrade.set(row.grade, new Map());
    const itemMap = byGrade.get(row.grade);
    if (!itemMap.has(row.item)) itemMap.set(row.item, []);
    itemMap.get(row.item).push(row);
  }
  return byGrade;
}

/**
 * 收集一个年级组（如 1-2 年级）下的全部成绩单 sheet
 * @param {number[]} grades
 * @returns {Array<{key:string,grade:number,item:string,type:string,gender:number,title:string,name:string,students?:Array,races?:Array,classes?:number[]}>}
 */
export function collectBandSheets(grades) {
  const byGrade = groupByGradeAndItem(loadStudents(grades));
  const sheets = [];

  for (const grade of [...byGrade.keys()].sort((a, b) => a - b)) {
    const itemMap = byGrade.get(grade);

    for (const item of [...itemMap.keys()].sort(compareEvent)) {
      const type = classifyEvent(item);
      const rows = itemMap.get(item);

      if (type === "relay") {
        const classes = [...new Set(rows.map(r => r.cnum))].sort((a, b) => a - b);
        if (classes.length === 0) continue;
        sheets.push({
          key: `${grade}-${item}-relay`,
          grade,
          item,
          type,
          gender: 0,
          title: sheetTitle(grade, 0, item),
          name: sheetName(grade, 0, item),
          classes,
        });
        continue;
      }

      for (const gender of [1, -1]) {
        const students = rows
          .filter(r => Number(r.gender) === gender)
          .sort((a, b) => a.cnum - b.cnum || a.number - b.number);
        if (students.length === 0) continue;

        const sheet = {
          key: `${grade}-${item}-${gender}`,
          grade,
          item,
          type,
          gender,
          title: sheetTitle(grade, gender, item),
          name: sheetName(grade, gender, item),
        };

        if (type === "track") {
          sheet.races = groupIntoRaces(students, 3);
        } else {
          sheet.students = students;
        }
        sheets.push(sheet);
      }
    }
  }

  return sheets;
}

import alasql from 'alasql';
export function Init() {
    alasql('CREATE TABLE IF NOT EXISTS students (number INT, name STRING, item STRING, grade INT, cnum INT, gender INT)');
    alasql('DELETE FROM students');
}

export function saveData(datas) {
    alasql('INSERT INTO students SELECT * FROM ?', [datas]);
}

export function findData(sql) {
    const res = alasql(sql);
    return res;
}

/**
 * 按运动员身份去重报名记录，姓名统一 trim 后返回
 */
export function uniqueAthletes(rows) {
    const seen = new Set();
    const athletes = [];
    let skipped = 0;
    for (const s of rows) {
        const name = String(s.name ?? "").trim();
        const key = JSON.stringify([s.grade, s.cnum, s.gender, s.number, name]);
        if (seen.has(key)) {
            skipped++;
            continue;
        }
        seen.add(key);
        athletes.push({ ...s, name });
    }
    console.log('uniqueAthletes: skipped duplicates =', skipped);
    return athletes;
}

export function parseSheet(array) {
    let sheet = []
    array.forEach(row => {
        sheet.push(row.sheet)
    });
    return sheet
}


let data = {
    number: '',
    name: '',
    item: '',
    grade: '',
    cnum: '',
    gender: '' //男 1 女 -1
}



function isNum(value) {
    if (typeof value !== 'number' || !Number.isInteger(value)) {
        return false;
    }
    return value >= 1000 && value <= 9999;
}

export function parseItem(array, items) {
    let datas = []
    let g_code = 1
    for (const rows of array) {
        g_code = 1
        if (!isNum(rows[0])) continue
        for (let i = 0; i < rows.length; i++) {
            const current = rows[i];
            if (isNum(current)) {
                const next = rows[i + 1];
                if (next !== null) {
                    data.number = current
                    data.name = next
                    data.gender = g_code
                    data.cnum = parseInt(String(current)[1], 10);
                    data.grade = parseInt(String(current)[0], 10);
                }
                i++;
                g_code = g_code * -1;
            }
            else if (current !== null) {
                data.item = items[i]
                const cp = { ...data }
                datas.push(cp)
            }
        }
    }
    return datas
}

export function parseItemByClass(rows) {
    let items = [];
    for (let i = 0; i < rows.length; i++) {
        let len = (rows[i].data[3].length - 1) / 2;
        items.push(rows[i].data[3].slice(2, len))
    }
    return items;
}

/**
 * 径赛分组：按班级轮流取人，每组最多 size 人
 * @returns {Array<Array<{number:number,name:string,cnum:number}>>}
 */
export function groupIntoRaces(arr, size = 3) {
  // 1. 按班级分组
  const classMap = new Map();
  arr.forEach(item => {
    const cls = item.cnum ?? (Math.floor(item.number / 100) % 10);
    if (!classMap.has(cls)) classMap.set(cls, []);
    classMap.get(cls).push(item);
  });

  const buckets = Array.from(classMap.entries())
    .map(([cls, students]) => ({ cls, students }));

  const races = [];

  // 2. 贪心取满 size 人的组
  while (true) {
    buckets.sort((a, b) => b.students.length - a.students.length);
    const available = buckets.filter(b => b.students.length > 0);
    if (available.length < size) break;

    const race = [];
    for (let i = 0; i < size; i++) {
      race.push(available[i].students.shift());
    }
    races.push(race);
  }

  // 3. 剩余的人作为最后一组
  const remaining = buckets.flatMap(b => b.students);
  if (remaining.length > 0) races.push(remaining);

  return races;
}

export function sortByGroup(arr) {
  const result = ["", "第一道", "第二道", "第三道"];
  groupIntoRaces(arr, 3).forEach((race, index) => {
    result.push(`第${index + 1}组`);
    for (const person of race) {
      result.push(`${person.number} ${person.name}`);
    }
  });
  return result;
}
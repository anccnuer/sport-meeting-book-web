import alasql from 'alasql';
export function Init() {
    alasql('CREATE TABLE IF NOT EXISTS students (number INT, name STRING, item STRING, grade INT, cnum INT, gender INT)');
}

export function saveData(datas) {
    alasql('INSERT INTO students SELECT * FROM ?', [datas]);
}

export function findData(sql) {
    const res = alasql(sql);
    return res;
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

export function sortByGroup(arr) {
  console.log('sortByGroup input:', arr);
  // 1. 按班级分组
  const classMap = new Map();
  arr.forEach(item => {
    const cls = item.cnum ?? (Math.floor(item.number / 100) % 10);
    if (!classMap.has(cls)) classMap.set(cls, []);
    classMap.get(cls).push(item);
  });
  console.log('sortByGroup classMap:', classMap);

  let buckets = Array.from(classMap.entries())
    .map(([cls, students]) => ({ cls, students }));

  const result = ["", "第一道", "第二道", "第三道"];
  let groupIndex = 1;

  // 2. 贪心取满 3 人的组
  while (true) {
    buckets.sort((a, b) => b.students.length - a.students.length);
    const available = buckets.filter(b => b.students.length > 0);
    if (available.length < 3) break;

    result.push(`第${groupIndex}组`);
    groupIndex++;
    for (let i = 0; i < 3; i++) {
      const person = available[i].students.shift();
      result.push(`${person.number} ${person.name}`);
    }
  }

  // 3. 剩余的人（1~2人）作为最后一组
  const remaining = buckets.flatMap(b => b.students);
  if (remaining.length > 0) {
    result.push(`第${groupIndex}组`);
    for (const person of remaining) {
      result.push(`${person.number} ${person.name}`);
    }
  }

  console.log('sortByGroup result:', result);
  return result;
}
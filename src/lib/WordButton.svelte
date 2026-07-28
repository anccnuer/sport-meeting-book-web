<script>
    import { title, table, emptyLine, exportWord, label } from "./createTable";
    import { findData, sortByGroup } from "./tools";
    let { items } = $props();

    function getGenderLabel(g) {
        return g === 1 ? "男" : "女";
    }

    function isRunningEvent(item) {
        return item.includes("米") && !item.includes("接力");
    }

    function isRelayEvent(item) {
        return item.includes("接力");
    }

    function queryAndSort(grade, item, gender) {
        const SQ = String.fromCharCode(39);
        const res = findData(
            `SELECT name, number, cnum FROM students WHERE grade = ${grade} AND item = ${SQ}${item}${SQ} AND gender = ${gender}`
        );
        console.log(`queryAndSort: grade=${grade}, item=${item}, gender=${gender}, rows=${res.length}`, res);
        if (res.length === 0) return null;

        if (isRunningEvent(item)) {
            return sortByGroup(res);
        } else {
            return res.map(r => `${r.number} ${r.name}`);
        }
    }

    function buildAthleteReferenceTable() {
        const res = findData(`SELECT name, number, grade, cnum, gender FROM students ORDER BY grade, cnum, gender, number`);
        console.log('buildAthleteReferenceTable: all students', res);

        const groups = new Map();
        for (const s of res) {
            const key = `${s.grade}-${s.cnum}-${s.gender}`;
            if (!groups.has(key)) groups.set(key, []);
            groups.get(key).push(`${s.number} ${s.name}`);
        }

        const lines = [];
        for (let g = 1; g <= 6; g++) {
            for (let c = 1; c <= 12; c++) {
                const maleKey = `${g}-${c}-1`;
                const femaleKey = `${g}-${c}--1`;
                const maleArr = groups.get(maleKey) || [];
                const femaleArr = groups.get(femaleKey) || [];
                if (maleArr.length === 0 && femaleArr.length === 0) continue;

                lines.push({ type: 'title', text: `${g}年级${c}班` });

                if (maleArr.length > 0) {
                    lines.push({ type: 'label', text: '男：' });
                    for (let i = 0; i < maleArr.length; i += 5) {
                        lines.push({ type: 'table', cells: maleArr.slice(i, i + 5) });
                    }
                }
                if (femaleArr.length > 0) {
                    lines.push({ type: 'label', text: '女：' });
                    for (let i = 0; i < femaleArr.length; i += 5) {
                        lines.push({ type: 'table', cells: femaleArr.slice(i, i + 5) });
                    }
                }
                lines.push({ type: 'empty' });
            }
        }
        return lines;
    }

    function d() {
        const content = [];
        console.log('=== 生成秩序册开始 ===', { items });

        content.push(title("1-3年级"));
        content.push(emptyLine());

        const grade1Items = items[0];
        for (const item of grade1Items) {
            if (isRelayEvent(item)) continue;

            for (let g = 1; g <= 3; g++) {
                const gradeItems = items[g - 1];
                if (!gradeItems.includes(item)) continue;

                const boys = queryAndSort(g, item, 1);
                if (boys) {
                    console.log(`添加男子组: grade=${g}, item=${item}, data=`, boys);
                    content.push(title(`${g}年级${item} ${getGenderLabel(1)}组`, false));
                    const isRun = isRunningEvent(item);
                    content.push(table(boys, isRun ? 4 : 5));
                }
            }
            for (let g = 1; g <= 3; g++) {
                const gradeItems = items[g - 1];
                if (!gradeItems.includes(item)) continue;

                const girls = queryAndSort(g, item, -1);
                if (girls) {
                    console.log(`添加女子组: grade=${g}, item=${item}, data=`, girls);
                    content.push(title(`${g}年级${item} ${getGenderLabel(-1)}组`, false));
                    const isRun = isRunningEvent(item);
                    content.push(table(girls, isRun ? 4 : 5));
                }
            }
            content.push(emptyLine());
        }

        content.push(emptyLine());
        content.push(title("4-6年级"));
        content.push(emptyLine());

        const grade4Items = items[3];
        for (const item of grade4Items) {
            if (isRelayEvent(item)) continue;

            for (let g = 4; g <= 6; g++) {
                const gradeItems = items[g - 1];
                if (!gradeItems.includes(item)) continue;

                const boys = queryAndSort(g, item, 1);
                if (boys) {
                    console.log(`添加男子组: grade=${g}, item=${item}, data=`, boys);
                    content.push(title(`${g}年级${item} ${getGenderLabel(1)}组`, false));
                    const isRun = isRunningEvent(item);
                    content.push(table(boys, isRun ? 4 : 5));
                }
            }
            for (let g = 4; g <= 6; g++) {
                const gradeItems = items[g - 1];
                if (!gradeItems.includes(item)) continue;

                const girls = queryAndSort(g, item, -1);
                if (girls) {
                    console.log(`添加女子组: grade=${g}, item=${item}, data=`, girls);
                    content.push(title(`${g}年级${item} ${getGenderLabel(-1)}组`, false));
                    const isRun = isRunningEvent(item);
                    content.push(table(girls, isRun ? 4 : 5));
                }
            }
            content.push(emptyLine());
        }

        content.push(emptyLine());
        content.push(title("参赛运动员号码对照表"));
        content.push(emptyLine());
        const refLines = buildAthleteReferenceTable();
        for (const line of refLines) {
            if (line.type === 'empty') {
                content.push(emptyLine());
            } else if (line.type === 'title') {
                content.push(title(line.text, false));
            } else if (line.type === 'label') {
                content.push(label(line.text));
            } else if (line.type === 'table') {
                content.push(table(line.cells, 5));
            }
        }

        console.log('=== 生成秩序册完成，content length:', content.length);
        exportWord(content, "秩序册");
    }
</script>

<button onclick={d} class="btn-accent w-full flex items-center justify-center gap-2"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>导出秩序册</button>

<script>
    import { title, table, emptyLine, exportWord } from "./createTable";
    import { findData, sortByGroup } from "./tools";
    let { items } = $props();
    let t = [];

    function getData(arr) {
        for (let i; i < 6; i++) {
            for (let a of arr) {
                let sql = `SELECT name,number FROM students WHERE grade = ${i} and item = ${a}`;
                let res = findData(sql);
                t.push(...{ label: `${i}年级${a}`, data: res });
            }
        }
    }

    $effect(() => {
        for (let i = 0; i < items.length; i++) {
            let item = items[i];
            getData(item);
        }
        console.log(t);
    });

    // 模拟多组表格数据（都是一维数组）
    const tableGroups = [
        {
            label: "第一组数据（默认5列）",
            data: [
                "张三",
                "研发部",
                "13800138000",
                "在职",
                "2026-01",
                "李四",
                "产品部",
                "13900139000",
                "在职",
                "2026-02",
            ],
        },
        {
            label: "第二组数据（4列）",
            data: [
                "显示器",
                "27寸",
                "20台",
                "S001",
                "键盘",
                "87键",
                "50台",
                "S002",
                "鼠标",
                "无线",
                "30台",
                "S003",
            ],
            column: 4,
        },
    ];

    // 组装文档

    function d() {
        const content = [];
        let l = findData(
            "SELECT name, number,cnum FROM students WHERE  grade = 1 and item = '50米'",
        );
        tableGroups[1].data = sortByGroup(l);
        tableGroups[1].column = 4;
        tableGroups.forEach((group, index) => {
            content.push(title(group.label));
            content.push(table(group.data, group.column));
            if (index !== tableGroups.length - 1) {
                content.push(emptyLine());
            }
        });
        exportWord(content, "a");
    }
</script>

<button onclick={d}>导出秩序册</button>

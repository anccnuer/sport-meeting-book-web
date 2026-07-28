<script>
    import { findData } from "./tools";
    let { items } = $props();
    let result = $state(null);
    function search() {
        console.log(grade, classNum, selectedItem, gender);
        let sql = `SELECT * FROM students WHERE  grade = ${grade} and cnum = ${classNum} and gender = ${gender} and item = "${selectedItem}"`;
        console.log(sql);
        result = findData(sql);
        console.log($state.snapshot(result));
    }

    let grade = $state();
    let classNum = $state();
    let selectedItem = $state();
    let gender = $state();
    const grades = [1, 2, 3, 4, 5, 6];
    const classes = [1, 2, 3, 4, 5, 6];
    const genders = [1, -1];
</script>

<span>年级</span>
<select bind:value={grade}>
    <option value="">请选择</option>
    {#each grades as g}
        <option value={g}>{g}年级</option>
    {/each}
</select>
<select bind:value={classNum}>
    <option value="">请选择</option>
    {#each classes as c}
        <option value={c}>{c}班</option>
    {/each}
</select>
<select bind:value={selectedItem}>
    <option value="">请选择</option>
    {#each items[grade - 1] as item}
        <option value={item}>{item}</option>
    {/each}
</select>
<select bind:value={gender}>
    <option value="">请选择</option>
    {#each genders as g}
        <option value={g}>{g}</option>
    {/each}
</select>
<button onclick={search}>查询</button>
<div></div>
{#if result != null}
    <table>
        <thead>
            <tr>
                <th>年级</th>
                <th>班级</th>
                <th>号码</th>
                <th>姓名</th>
                <th>项目</th>
                <th>性别</th>
            </tr>
        </thead>
        <tbody>
            {#each result as item}
                <tr>
                    <td>{item.grade}</td>
                    <td>{item.cnum}</td>
                    <td>{item.number}</td>
                    <td>{item.name}</td>
                    <td>{item.item}</td>
                    <td>{item.gender}</td>
                </tr>
            {/each}
        </tbody>
    </table>
{/if}

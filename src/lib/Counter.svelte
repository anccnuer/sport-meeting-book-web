<script>
import readXlsxFile from "read-excel-file/browser";
import { parseSheet, parseItem, Init, saveData, parseItemByClass, findData } from "./tools";
import ScoreSheetPanel from "./ScoreSheetPanel.svelte";

let WordButton = $state();
  import("./WordButton.svelte").then(m => WordButton = m.default);

  let { onDataLoaded, onQueryResult } = $props();

  let rows = $state([]);
  let items = $state([]);
  let fileName = $state("");
  let isUploaded = $state(false);

  let grade = $state();
  let classNum = $state();
  let selectedItem = $state();
  let gender = $state();

  const grades = [1, 2, 3, 4, 5, 6];
  let classOptions = $state([]);
  const genderOptions = [
    { value: 1, label: "男" },
    { value: -1, label: "女" },
  ];

  $effect(() => {
    if (!isUploaded) {
      classOptions = [];
      return;
    }
    let sql = grade
      ? `SELECT DISTINCT cnum FROM students WHERE grade = ${grade} ORDER BY cnum`
      : `SELECT DISTINCT cnum FROM students ORDER BY cnum`;
    let result = findData(sql);
    classOptions = result.map(r => r.cnum);
  });

  function parseExcel() {
    Init();
    for (let row of rows) {
      let datas = parseItem(row.data, row.data[3]);
      saveData(datas);
    }
  }

  async function handleFileChange(event) {
    const file = event.target.files[0];
    if (!file) return;
    fileName = file.name;
    rows = await readXlsxFile(file);
    parseExcel();
    items = parseItemByClass(rows);
    isUploaded = true;
    grade = undefined;
    classNum = undefined;
    selectedItem = undefined;
    gender = undefined;
    onDataLoaded?.(items);
  }

  function search() {
    let conditions = [];
    if (grade) conditions.push(`grade = ${grade}`);
    if (classNum) conditions.push(`cnum = ${classNum}`);
    if (selectedItem) conditions.push(`item = "${selectedItem}"`);
    if (gender) conditions.push(`gender = ${gender}`);

    let sql = "SELECT * FROM students";
    if (conditions.length > 0) {
      sql += " WHERE " + conditions.join(" AND ");
    }
    sql += " ORDER BY grade, cnum, gender, number";

    let result = findData(sql);
    onQueryResult?.(result);
  }
</script>

<div class="space-y-6">
  <div class="rounded-2xl bg-white p-6 shadow-md shadow-[#d4c5b0]/30">
    <h3 class="font-semibold text-base text-[#3d3a36] mb-4">上传 Excel 文件</h3>

    <label class="upload-zone cursor-pointer">
      <input
        type="file"
        accept=".xlsx,.xls"
        onchange={handleFileChange}
        class="hidden"
      />
      <div class="flex flex-col items-center gap-3">
        <div class="w-12 h-12 rounded-full bg-[#7a9e7b]/10 flex items-center justify-center">
          <svg class="w-6 h-6 text-[#7a9e7b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5-5m0 0l5 5m-5-5v12" />
          </svg>
        </div>
        <div>
          <p class="text-sm font-medium text-[#3d3a36]">点击选择 Excel 文件</p>
          <p class="text-xs text-[#8c8780] mt-0.5">支持 .xlsx 格式</p>
        </div>
      </div>
    </label>

    {#if fileName}
      <div class="mt-4 rounded-xl bg-[#e8c98a]/15 border border-[#e8c98a]/40 px-4 py-3 text-sm text-[#3d3a36] flex items-center gap-2">
        <svg class="w-4 h-4 shrink-0 text-[#d4a574]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <span class="truncate">{fileName}</span>
      </div>
    {/if}

    {#if isUploaded}
      <div class="mt-4 rounded-xl bg-[#faf7f2] border border-[#e0d8ce] p-4">
        <div class="flex items-center gap-2 mb-3 pb-3 border-b border-[#e0d8ce]">
          <svg class="w-4 h-4 text-[#7a9e7b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span class="text-sm font-medium text-[#5c7d5d]">文件解析成功</span>
        </div>
        <div class="grid grid-cols-2 gap-3 text-xs">
          <div class="rounded-lg bg-white border border-[#e0d8ce] p-3 text-center">
            <div class="font-medium text-[#7a9e7b]">数据行数</div>
            <div class="text-base font-semibold text-[#3d3a36] mt-0.5">{rows.length}</div>
          </div>
          <div class="rounded-lg bg-white border border-[#e0d8ce] p-3 text-center">
            <div class="font-medium text-[#d4a574]">项目数</div>
            <div class="text-base font-semibold text-[#3d3a36] mt-0.5">{items.length}</div>
          </div>
        </div>
      </div>
    {/if}
  </div>

  {#if isUploaded}
    <div class="rounded-2xl bg-white p-6 shadow-md shadow-[#d4c5b0]/30">
      <h3 class="font-semibold text-base text-[#3d3a36] mb-4">筛选查询</h3>

      <div class="space-y-3">
        <p class="text-xs text-[#8c8780]">选择筛选条件后点击查询，可留空以查询全部</p>

        <div>
          <label for="grade" class="text-xs font-medium text-[#8c8780] mb-1 block">年级</label>
          <select id="grade" bind:value={grade} onchange={() => classNum = undefined} class="input-field w-full text-sm">
            <option value={undefined}>全部年级</option>
            {#each grades as g}
              <option value={g}>{g}年级</option>
            {/each}
          </select>
        </div>

        <div>
          <label for="classNum" class="text-xs font-medium text-[#8c8780] mb-1 block">班级</label>
          <select id="classNum" bind:value={classNum} class="input-field w-full text-sm">
            <option value={undefined}>全部班级</option>
            {#each classOptions as c}
              <option value={c}>{c}班</option>
            {/each}
          </select>
        </div>

        <div>
          <label for="selectedItem" class="text-xs font-medium text-[#8c8780] mb-1 block">比赛项目</label>
          <select id="selectedItem" bind:value={selectedItem} class="input-field w-full text-sm">
            <option value={undefined}>全部项目</option>
            {#if grade}
              {#each items[grade - 1] as item}
                <option value={item}>{item}</option>
              {/each}
            {:else}
              {#each items as gradeItems}
                {#each gradeItems as item}
                  <option value={item}>{item}</option>
                {/each}
              {/each}
            {/if}
          </select>
        </div>

        <div>
          <label for="gender" class="text-xs font-medium text-[#8c8780] mb-1 block">性别</label>
          <select id="gender" bind:value={gender} class="input-field w-full text-sm">
            <option value={undefined}>全部性别</option>
            {#each genderOptions as g}
              <option value={g.value}>{g.label}</option>
            {/each}
          </select>
        </div>

        <button onclick={search} class="btn-primary w-full mt-2 text-sm justify-center flex items-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          查询
        </button>
      </div>

      <div class="mt-4 pt-4 border-t border-[#e0d8ce]">
        {#if WordButton}
          <WordButton {items} />
        {/if}
        <ScoreSheetPanel {items} />
      </div>
    </div>
  {:else}
    <div class="rounded-2xl bg-white p-6 shadow-md shadow-[#d4c5b0]/30 text-center">
      <div class="w-10 h-10 rounded-full bg-[#efe8de] flex items-center justify-center mx-auto mb-3">
        <svg class="w-5 h-5 text-[#8c8780]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <p class="text-sm text-[#8c8780]">请先上传 Excel 文件</p>
      <p class="text-xs text-[#a09890] mt-1">上传后可使用筛选查询功能</p>
    </div>
  {/if}
</div>

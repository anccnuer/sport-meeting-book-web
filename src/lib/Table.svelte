<script>
  let { items = null, queryResult = null, hasSearched = false } = $props();

  function genderLabel(g) {
    return g === 1 ? "男" : "女";
  }
</script>

<div class="rounded-2xl bg-white p-6 shadow-md shadow-[#d4c5b0]/30 min-h-[300px]">
  <h3 class="font-semibold text-base text-[#3d3a36] mb-4">选手数据</h3>

  {#if !items}
    <div class="flex flex-col items-center justify-center py-16 text-center">
      <div class="w-14 h-14 rounded-full bg-[#efe8de] flex items-center justify-center mb-4">
        <svg class="w-7 h-7 text-[#8c8780]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      </div>
      <p class="text-sm text-[#8c8780]">暂无数据</p>
      <p class="text-xs text-[#a09890] mt-1">请在左侧上传 Excel 文件</p>
    </div>

  {:else if !hasSearched}
    <div class="flex flex-col items-center justify-center py-12 text-center">
      <div class="w-14 h-14 rounded-full bg-[#7a9e7b]/10 flex items-center justify-center mb-4">
        <svg class="w-7 h-7 text-[#7a9e7b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <p class="text-sm text-[#8c8780]">选择筛选条件后点击查询</p>
      <p class="text-xs text-[#a09890] mt-1">可留空某项以查询全部数据</p>
    </div>

  {:else if queryResult && queryResult.length === 0}
    <div class="flex flex-col items-center justify-center py-12 text-center">
      <div class="w-14 h-14 rounded-full bg-[#e8c98a]/20 flex items-center justify-center mb-4">
        <svg class="w-7 h-7 text-[#d4a574]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <p class="text-sm text-[#8c8780]">未找到匹配的选手数据</p>
      <p class="text-xs text-[#a09890] mt-1">请调整筛选条件后重试</p>
    </div>

  {:else}
    <div class="flex items-center justify-between mb-3">
      <p class="text-xs text-[#8c8780]">
        共 <span class="font-medium text-[#3d3a36]">{queryResult.length}</span> 名选手
      </p>
    </div>
    <div class="overflow-x-auto rounded-xl border border-[#e0d8ce]">
      <table class="w-full text-sm">
        <thead>
          <tr class="bg-[#efe8de] text-[#3d3a36] text-left">
            <th class="px-4 py-3 font-medium">年级</th>
            <th class="px-4 py-3 font-medium">班级</th>
            <th class="px-4 py-3 font-medium">号码</th>
            <th class="px-4 py-3 font-medium">姓名</th>
            <th class="px-4 py-3 font-medium">项目</th>
            <th class="px-4 py-3 font-medium">性别</th>
          </tr>
        </thead>
        <tbody>
          {#each queryResult as item, i}
            <tr class="border-t border-[#e0d8ce] hover:bg-[#f7f3ee] transition-colors">
              <td class="px-4 py-2.5">{item.grade}</td>
              <td class="px-4 py-2.5">{item.cnum}</td>
              <td class="px-4 py-2.5">{item.number}</td>
              <td class="px-4 py-2.5 font-medium">{item.name}</td>
              <td class="px-4 py-2.5">{item.item}</td>
              <td class="px-4 py-2.5">{genderLabel(item.gender)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {/if}
</div>

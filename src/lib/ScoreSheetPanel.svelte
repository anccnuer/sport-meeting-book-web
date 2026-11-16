<script>
  import { BANDS } from "./scoreSheet/spec.js";
  import { collectBandSheets } from "./scoreSheet/data.js";
  import {
    downloadScoreSheet,
    invalidateScoreSheetCache,
  } from "./scoreSheet/download.js";

  let { items = null } = $props();

  let prefix = $state("");
  let counts = $state({});
  let loadingKey = $state(null);
  let message = $state({ type: "", text: "" });

  let total = $derived(
    Object.values(counts).reduce((sum, count) => sum + count, 0)
  );

  $effect(() => {
    invalidateScoreSheetCache();
    if (!items) {
      counts = {};
      return;
    }
    const next = {};
    for (const band of BANDS) {
      try {
        next[band.key] = collectBandSheets(band.grades).length;
      } catch (error) {
        console.error("统计成绩单数量失败", error);
        next[band.key] = 0;
      }
    }
    counts = next;
  });

  async function handleDownload(band) {
    if (loadingKey) return;
    loadingKey = band.key;
    message = { type: "", text: "" };
    try {
      const result = await downloadScoreSheet(band, prefix);
      message = {
        type: "success",
        text: `已生成 ${result.fileName}（${result.sheetCount} 张表）`,
      };
    } catch (error) {
      console.error("生成成绩单失败", error);
      message = {
        type: "error",
        text: error?.message || "生成成绩单失败，请重试",
      };
    } finally {
      loadingKey = null;
    }
  }
</script>

<div class="mt-4 pt-4 border-t border-[#e0d8ce]">
  <div class="flex items-baseline justify-between mb-1">
    <h3 class="font-semibold text-base text-[#3d3a36]">导出成绩单</h3>
    <span class="text-xs text-[#8c8780]">共 {total} 张表</span>
  </div>
  <p class="text-xs text-[#8c8780] mb-3">
    按年级组分别生成成绩记录表，成绩与排名留空供现场填写
  </p>

  <label for="score-prefix" class="text-xs font-medium text-[#8c8780] mb-1 block">
    文件名前缀（可选）
  </label>
  <input
    id="score-prefix"
    bind:value={prefix}
    maxlength="20"
    placeholder="如 26秋"
    class="input-field w-full text-sm mb-3"
  />

  <div class="space-y-2">
    {#each BANDS as band}
      {@const count = counts[band.key] ?? 0}
      <button
        type="button"
        onclick={() => handleDownload(band)}
        disabled={count === 0 || loadingKey !== null}
        class="w-full flex items-center justify-between rounded-xl border border-[#d4c5b0] bg-[#faf7f2] px-4 py-3 text-sm text-[#3d3a36] transition-all duration-300 hover:bg-[#efe8de] hover:shadow-md hover:shadow-[#d4c5b0]/30 focus:outline-none focus:ring-2 focus:ring-[#7a9e7b]/40 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-[#faf7f2] disabled:hover:shadow-none"
      >
        <span class="flex items-center gap-2">
          <svg class="w-4 h-4 text-[#7a9e7b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2M9 7h6m-6 10h6" />
          </svg>
          {band.label}成绩单
        </span>
        <span class="text-xs text-[#8c8780]">
          {#if loadingKey === band.key}
            生成中…
          {:else}
            {count > 0 ? `${count} 张表` : "无数据"}
          {/if}
        </span>
      </button>
    {/each}
  </div>

  {#if message.text}
    <p
      class="mt-3 text-xs leading-relaxed"
      class:text-[#5c7d5d]={message.type === "success"}
      class:text-[#b4544a]={message.type === "error"}
    >
      {message.text}
    </p>
  {/if}
</div>

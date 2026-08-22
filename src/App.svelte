<script>
  import Counter from "./lib/Counter.svelte";
  import Table from "./lib/Table.svelte";
  import FloatingGimmick from "./lib/FloatingGimmick.svelte";

  let items = $state(null);
  let queryResult = $state(null);
  let hasSearched = $state(false);

  function handleDataLoaded(data) {
    items = data;
    queryResult = null;
    hasSearched = false;
  }

  function handleQueryResult(result) {
    queryResult = result;
    hasSearched = true;
  }
</script>

<div class="bg-texture min-h-screen">
  <nav class="bg-[#faf7f2]/80 backdrop-blur-sm border-b border-[#e0d8ce] px-6 md:px-10 py-4 md:py-5 sticky top-0 z-50">
    <div class="max-w-7xl mx-auto">
      <a href="/" style="font-family: var(--font-title)" class="font-semibold text-xl md:text-3xl tracking-wide text-[#3d3a36]">
        运动会秩序册生成系统
      </a>
    </div>
  </nav>

  <main class="max-w-7xl mx-auto px-6 py-8 md:py-12">
    <div class="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8 items-start">
      <div class="space-y-6">
        <Counter
          onDataLoaded={handleDataLoaded}
          onQueryResult={handleQueryResult}
        />
      </div>
      <div>
        <Table {items} {queryResult} {hasSearched} />
      </div>
    </div>
  </main>
</div>

<FloatingGimmick />

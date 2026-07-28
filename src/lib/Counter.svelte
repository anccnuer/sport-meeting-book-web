<script>
  import readXlsxFile from "read-excel-file/browser";
  import { parseSheet, parseItem, Init, saveData, parseItemByClass } from "./tools";
  import Table from "./Table.svelte";
  import WordButton from "./WordButton.svelte";
  let rows = [];
  let items = [];
  function parseExcel() {
    let sheetName = parseSheet(rows);
    Init();

    for (let row of rows) {
      let datas = parseItem(row.data, row.data[3]);
      saveData(datas);
    }
  }

  async function handleFileChange(event) {
    const file = event.target.files[0];
    if (!file) return;
    rows = await readXlsxFile(file);
    console.log(rows);
    parseExcel();
    items = parseItemByClass(rows);
    console.log(items)
  }
</script>

<input type="file" onchange={handleFileChange} />

<Table items = {items}></Table>
<WordButton items = {items}></WordButton>

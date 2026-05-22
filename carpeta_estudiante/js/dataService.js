const DataService = (() => {
  const PRODUCTION_BASE_PATH = 'data/produccion_base.csv';
  const PRODUCTION_ERRORS_PATH = 'data/datos_con_errores.csv';
  const INVENTORY_PATH = 'data/inventario_base.json';

  async function loadText(path) {
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(`No fue posible leer el archivo: ${path}`);
    }
    return response.text();
  }

  async function loadJson(path) {
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(`No fue posible leer el JSON: ${path}`);
    }
    return response.json();
  }

  async function loadCsv(path) {
    const csv = await loadText(path);
    const parsed = Papa.parse(csv, {
      header: true,
      skipEmptyLines: true,
      transformHeader: header => header.trim(),
      transform: value => typeof value === 'string' ? value.trim() : value
    });

    if (parsed.errors.length > 0) {
      console.warn('Advertencias al leer CSV:', parsed.errors);
    }

    return parsed.data;
  }

  async function loadProductionData() {
    const produccionBase = await loadCsv(PRODUCTION_BASE_PATH);
    const produccionConErrores = await loadCsv(PRODUCTION_ERRORS_PATH);
    return [...produccionBase, ...produccionConErrores];
  }

  async function loadInventoryData() {
    return loadJson(INVENTORY_PATH);
  }

  async function loadAllData() {
    const produccion = await loadProductionData();
    const inventario = await loadInventoryData();

    return {
      produccion,
      inventario
    };
  }

  return { loadAllData, loadProductionData, loadInventoryData, loadCsv, loadJson };
})();

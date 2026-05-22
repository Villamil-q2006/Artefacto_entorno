/**
 * js/validators.js
 * Validaciones de integridad de datos para AgroData Integridad Pro.
 */

const Validators = {
    // PROFESOR: Validar un registro de producción (CSV)
    validateProductionRows(rows) {
        if (!rows || !Array.isArray(rows)) return [];
        
        const idsVistos = new Set();
        const idsDuplicados = new Set();
        
        rows.forEach(row => {
            if (row && row.id) {
                if (idsVistos.has(row.id)) {
                    idsDuplicados.add(row.id);
                } else {
                    idsVistos.add(row.id);
                }
            }
        });

        return rows.map((row, index) => {
            const rowNumber = index + 1;
            const issues = [];

            if (!row) return { rowNumber, data: row, issues };

            // PROFESOR: Validar que los campos clave no estén vacíos
            if (!row.id || !row.fecha || !row.producto || !row.cantidad || !row.unidad || !row.responsable) {
                issues.push({ type: 'error', message: "Existen campos obligatorios vacíos en este registro." });
            }

            // PROFESOR: Validar que hectáreas sea un número válido y mayor a cero
            // NOTA DE AJUSTE EN ENTORNO: Adaptado a la columna 'cantidad' del CSV real de la tabla para proteger la consistencia numérica.
            const cantidadNum = parseFloat(row.cantidad);
            if (isNaN(cantidadNum)) {
                issues.push({ type: 'error', message: `Cantidad inválida: '${row.cantidad}'. Debe ser un número.` });
            }

            const cantidad = parseFloat(row.cantidad);
            if (!isNaN(cantidad)) {
                if (cantidad < 0) {
                    issues.push({ type: 'error', message: `Cantidad negativa detectada: '${row.cantidad}'. No se permite producción menor a cero.` });
                } else if (cantidad === 0) {
                    issues.push({ type: 'warning', message: "Cantidad de producción igual a cero. Verificar si hubo pérdida total." });
                }
            }

            if (row.id && idsDuplicados.has(row.id)) {
                issues.push({ type: 'error', message: `ID Duplicado detectado: '${row.id}'.` });
            }

            return { rowNumber, data: row, issues };
        });
    },

    // PROFESOR: Validar registros de inventario (JSON)
    validateInventory(rows) {
        if (!rows || !Array.isArray(rows)) return [];

        return rows.map((row, index) => {
            const rowNumber = index + 1;
            const issues = [];

            if (!row) return { rowNumber, data: row, issues };

            const stock = parseFloat(row.stock);
            if (isNaN(stock)) {
                issues.push({ type: 'error', message: `Stock inválido para el ítem ${row.codigo_item}.` });
            } else if (stock < 0) {
                issues.push({ type: 'error', message: `Stock negativo en ítem ${row.codigo_item}: ${row.stock}.` });
            }

            return { rowNumber, data: row, issues };
        });
    },

    // PROFESOR: Crear resumen estadístico
    createSummary(productionRows, inventoryRows) {
        const allRows = productionRows.concat(inventoryRows);
        let total = allRows.length;
        let valid = 0;
        let errors = 0;
        let warnings = 0;

        allRows.forEach(row => {
            const issues = row && Array.isArray(row.issues) ? row.issues : [];
            if (issues.length === 0) {
                valid++;
            }

            issues.forEach(issue => {
                if (issue.type === 'error') errors++;
                if (issue.type === 'warning') warnings++;
            });
        });

        return { total, valid, errors, warnings };
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = Validators;
}

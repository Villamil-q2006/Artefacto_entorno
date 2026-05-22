const UI = (() => {
  let chart = null;

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function cell(value) {
    const safeValue = escapeHtml(value);
    return safeValue || '-';
  }

  function statusFromIssues(issues) {
    if (!issues || issues.length === 0) return 'ok';
    return issues.some(issue => issue.type === 'error') ? 'error' : 'warning';
  }

  function badge(status) {
    if (status === 'ok') return '<span class="badge ok"><i class="fa-solid fa-check"></i> Valido</span>';
    if (status === 'warning') return '<span class="badge warning"><i class="fa-solid fa-triangle-exclamation"></i> Advertencia</span>';
    return '<span class="badge danger"><i class="fa-solid fa-xmark"></i> Error</span>';
  }

  function rowClass(status) {
    if (status === 'ok') return 'row-ok';
    if (status === 'warning') return 'row-warning';
    return 'row-danger';
  }

  function issueText(issues) {
    if (!issues || !issues.length) return 'Sin problemas detectados.';
    return issues.map(issue => escapeHtml(issue.message)).join(' | ');
  }

  function renderMetrics(summary) {
    document.getElementById('totalRegistros').textContent = summary.total;
    document.getElementById('registrosValidos').textContent = summary.valid;
    document.getElementById('advertencias').textContent = summary.warnings;
    document.getElementById('errores').textContent = summary.errors;
  }

  function renderProduction(rows) {
    const tbody = document.getElementById('tablaProduccion');

    tbody.innerHTML = rows.map(validatedRow => {
      const data = validatedRow.data || {};
      const issues = validatedRow.issues || [];
      const status = statusFromIssues(issues);

      return `
        <tr class="${rowClass(status)}">
          <td>${cell(data.fecha)}</td>
          <td>${cell(data.producto)}</td>
          <td>${cell(data.cantidad)}</td>
          <td>${cell(data.unidad)}</td>
          <td>${cell(data.responsable)}</td>
          <td>${badge(status)}<br><small>${issueText(issues)}</small></td>
        </tr>
      `;
    }).join('');
  }

  function renderInventory(rows) {
    const tbody = document.getElementById('tablaInventario');

    tbody.innerHTML = rows.map(validatedRow => {
      const data = validatedRow.data || {};
      const issues = validatedRow.issues || [];
      const status = statusFromIssues(issues);

      return `
        <tr class="${rowClass(status)}">
          <td>${cell(data.codigo_item)}</td>
          <td>${cell(data.nombre)}</td>
          <td>${cell(data.stock)}</td>
          <td>${cell(data.unidad)}</td>
          <td>${cell(data.categoria)}</td>
          <td>${badge(status)}<br><small>${issueText(issues)}</small></td>
        </tr>
      `;
    }).join('');
  }

  function renderDiagnosis(issues) {
    const list = document.getElementById('listaDiagnostico');
    if (!issues.length) {
      list.innerHTML = '<li>No se detectaron problemas de integridad.</li>';
      return;
    }

    list.innerHTML = issues.map(issue => `
      <li><strong>${escapeHtml(issue.source)}</strong> - fila ${cell(issue.rowNumber)}: ${escapeHtml(issue.message)}</li>
    `).join('');
  }

  function renderChart(summary) {
    const canvas = document.getElementById('graficoIntegridad');
    if (!canvas || typeof Chart === 'undefined') return;
    if (chart) chart.destroy();

    chart = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: ['Validos', 'Advertencias', 'Errores'],
        datasets: [{
          data: [summary.valid, summary.warnings, summary.errors],
          backgroundColor: ['#15803d', '#b45309', '#b91c1c']
        }]
      },
      options: {
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });
  }

  function renderAll(report) {
    renderMetrics(report.summary);
    renderProduction(report.productionRows || []);
    renderInventory(report.inventoryRows || []);
    renderDiagnosis(report.issues || []);
    renderChart(report.summary);
  }

  return { renderAll };
})();

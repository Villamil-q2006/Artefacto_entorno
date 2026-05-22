/**
 * js/reports.js
 * Exportacion de reportes para AgroData Integridad Pro.
 */

const Reports = (() => {
  function formatIssue(issue) {
    return `${issue.source} - fila ${issue.rowNumber}: ${issue.message}`;
  }

  function reportLines(report) {
    const summary = report.summary || {};
    const issues = report.issues || [];

    return [
      'AgroData Integridad Pro - Reporte de Integridad',
      `Fecha de generacion: ${new Date(report.generatedAt || Date.now()).toLocaleString()}`,
      '',
      'Resumen',
      `Total de registros: ${summary.total || 0}`,
      `Registros validos: ${summary.valid || 0}`,
      `Errores criticos: ${summary.errors || 0}`,
      `Advertencias: ${summary.warnings || 0}`,
      '',
      'Hallazgos',
      ...(issues.length ? issues.map(formatIssue) : ['No se detectaron problemas de integridad.'])
    ];
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function exportTxt(report) {
    downloadFile('AgroData_Reporte_Integridad.txt', reportLines(report).join('\n'), 'text/plain;charset=utf-8');
  }

  function exportJson(report) {
    downloadFile(
      'AgroData_Reporte_Integridad.json',
      JSON.stringify(report, null, 2),
      'application/json;charset=utf-8'
    );
  }

  function exportPdf(report) {
    if (typeof window.jspdf === 'undefined') {
      Swal.fire({
        icon: 'error',
        title: 'Error de libreria',
        text: 'La libreria jsPDF no esta cargada. Ejecuta npm run setup:libs.'
      });
      return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const lines = reportLines(report);
    let y = 20;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text(lines[0], 14, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);

    lines.slice(1).forEach(line => {
      if (y > 275) {
        doc.addPage();
        y = 20;
      }

      y += line ? 7 : 4;
      const wrapped = doc.splitTextToSize(line || ' ', 180);
      doc.text(wrapped, 14, y);
      y += (wrapped.length - 1) * 5;
    });

    doc.save('AgroData_Reporte_Integridad.pdf');
  }

  return { exportTxt, exportJson, exportPdf };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = Reports;
}

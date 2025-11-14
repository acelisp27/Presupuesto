/**
 * BUDGET APP - WEB APPLICATION
 * Abre la aplicación web completa con 3 pestañas
 */

/**
 * Abre la aplicación web completa
 */
function openBudgetApp() {
  const html = HtmlService.createHtmlOutputFromFile('BudgetApp')
    .setTitle('Budget Planner')
    .setWidth(1400)
    .setHeight(800);
  
  SpreadsheetApp.getUi().showModalDialog(html, 'Budget Planner - Complete System');
}

/**
 * Obtiene los datos completos para la aplicación
 */
function getBudgetAppData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  return {
    tracking: {
      stats: getTrackingStats(),
      transactions: getAllTransactions(100) // Últimas 100
    },
    planning: {
      year: getCurrentYear(),
      data: getBudgetPlanningData()
    },
    dashboard: getDashboardData()
  };
}

/**
 * Obtiene los datos de Budget Planning
 */
function getBudgetPlanningData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  
  if (!sheet) {
    return { error: 'Budget Planning sheet not found' };
  }
  
  return {
    income: getSectionDataFormatted(sheet, 'Income'),
    expenses: getSectionDataFormatted(sheet, 'Expenses'),
    savings: getSectionDataFormatted(sheet, 'Savings')
  };
}

/**
 * Obtiene datos de una sección formateados
 */
function getSectionDataFormatted(sheet, sectionName) {
  const sectionData = getSectionData(sheet, sectionName);
  const totalRow = findTotalRow(sheet, sectionName);
  
  const categories = sectionData.map(row => ({
    name: row[0],
    months: {
      jan: row[1] || 0,
      feb: row[2] || 0,
      mar: row[3] || 0,
      apr: row[4] || 0,
      may: row[5] || 0,
      jun: row[6] || 0,
      jul: row[7] || 0,
      aug: row[8] || 0,
      sep: row[9] || 0,
      oct: row[10] || 0,
      nov: row[11] || 0,
      dec: row[12] || 0
    },
    total: row[13] || 0
  }));
  
  const total = getTotalForSection(sheet, sectionName, 14);
  
  return {
    categories: categories,
    total: total
  };
}


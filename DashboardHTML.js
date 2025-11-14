/**
 * DASHBOARD HTML INTERACTIVO
 * Crea un dashboard web interactivo similar al de Excel
 */

/**
 * Abre el dashboard HTML en un sidebar
 */
function openHTMLDashboard() {
  const html = HtmlService.createHtmlOutputFromFile('DashboardTemplate')
    .setTitle('Budget Dashboard')
    .setWidth(1200);
  
  SpreadsheetApp.getUi().showSidebar(html);
}

/**
 * Obtiene todos los datos del dashboard para el HTML
 */
function getDashboardData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const budgetSheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  
  if (!budgetSheet) {
    return {error: 'Budget Planning sheet not found'};
  }
  
  const data = {
    year: getCurrentYear(),
    period: 'Total Year',
    metrics: calculateDashboardMetrics(budgetSheet),
    breakdown: {
      income: getBreakdownData(budgetSheet, 'Income'),
      expenses: getBreakdownData(budgetSheet, 'Expenses'),
      savings: getBreakdownData(budgetSheet, 'Savings')
    },
    charts: {
      incomeCategories: getCategoryData(budgetSheet, 'Income'),
      expensesCategories: getCategoryData(budgetSheet, 'Expenses'),
      savingsCategories: getCategoryData(budgetSheet, 'Savings'),
      monthlyTracked: getMonthlyTrackedData(budgetSheet)
    }
  };
  
  return data;
}

/**
 * Obtiene datos de breakdown para una sección
 */
function getBreakdownData(sheet, sectionName) {
  const sectionData = getSectionData(sheet, sectionName);
  const totalRow = findTotalRow(sheet, sectionName);
  
  const categories = sectionData.map(row => ({
    name: row[0],
    tracked: row[13] || 0,
    budget: 0, // Placeholder - agregar columna de presupuesto si existe
    percentComplete: 0,
    remaining: 0,
    excess: 0
  }));
  
  const total = getTotalForSection(sheet, sectionName, 14);
  
  return {
    categories: categories,
    total: total
  };
}

/**
 * Obtiene datos de categorías para gráfico circular
 */
function getCategoryData(sheet, sectionName) {
  const sectionData = getSectionData(sheet, sectionName);
  
  return sectionData
    .filter(row => row[13] > 0) // Solo categorías con valores
    .map(row => ({
      name: row[0],
      value: row[13] || 0
    }));
}

/**
 * Obtiene datos mensuales para gráfico de barras
 */
function getMonthlyTrackedData(sheet) {
  const incomeTotal = findTotalRow(sheet, 'Income');
  const expensesTotal = findTotalRow(sheet, 'Expenses');
  const savingsTotal = findTotalRow(sheet, 'Savings');
  
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  const data = months.map((month, index) => {
    const col = index + 2; // Columna B = 2
    
    return {
      month: month,
      income: incomeTotal ? sheet.getRange(incomeTotal, col).getValue() || 0 : 0,
      expenses: expensesTotal ? sheet.getRange(expensesTotal, col).getValue() || 0 : 0,
      savings: savingsTotal ? sheet.getRange(savingsTotal, col).getValue() || 0 : 0
    };
  });
  
  return data;
}

/**
 * Actualiza el año en el dashboard
 */
function updateDashboardYear(year) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const settingsSheet = ss.getSheetByName(SHEET_NAMES.SETTINGS);
  
  if (settingsSheet) {
    settingsSheet.getRange('B2').setValue(parseInt(year));
  }
  
  updateYearInBudgetSheet(parseInt(year));
  
  return {success: true, year: year};
}


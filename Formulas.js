/**
 * FÓRMULAS Y CÁLCULOS
 * Funciones auxiliares para cálculos y fórmulas dinámicas
 */

/**
 * Calcula el balance mensual
 */
function calculateMonthlyBalance(sheet, month) {
  const incomeTotal = findTotalRow(sheet, 'Income');
  const expensesTotal = findTotalRow(sheet, 'Expenses');
  
  if (!incomeTotal || !expensesTotal) return 0;
  
  const income = sheet.getRange(incomeTotal, month).getValue();
  const expenses = sheet.getRange(expensesTotal, month).getValue();
  
  return income - expenses;
}

/**
 * Obtiene los datos de una sección completa
 */
function getSectionData(sheet, sectionName) {
  const section = findSection(sheet, sectionName);
  
  if (!section) return [];
  
  const data = sheet.getRange(section.startRow + 1, 1, section.endRow - section.startRow - 2, 16).getValues();
  
  return data.filter(row => row[0] && !row[0].toString().startsWith('Enter '));
}

/**
 * Calcula el porcentaje de cada categoría sobre el total
 */
function calculateCategoryPercentages(sheet, sectionName) {
  const sectionData = getSectionData(sheet, sectionName);
  const totalRow = findTotalRow(sheet, sectionName);
  
  if (!totalRow || sectionData.length === 0) return [];
  
  const total = sheet.getRange(totalRow, 14).getValue(); // Total 2024
  
  if (total === 0) return [];
  
  return sectionData.map(row => ({
    category: row[0],
    amount: row[13], // Total 2024 (columna N)
    percentage: (row[13] / total * 100).toFixed(2)
  }));
}

/**
 * Calcula el promedio mensual
 */
function calculateMonthlyAverage(sheet, sectionName) {
  const totalRow = findTotalRow(sheet, sectionName);
  
  if (!totalRow) return 0;
  
  let sum = 0;
  let count = 0;
  
  for (let col = 2; col <= 13; col++) { // Columnas B a M (meses)
    const value = sheet.getRange(totalRow, col).getValue();
    if (typeof value === 'number' && value !== 0) {
      sum += value;
      count++;
    }
  }
  
  return count > 0 ? sum / count : 0;
}

/**
 * Encuentra el mes con mayor valor
 */
function findMaxMonth(sheet, sectionName) {
  const totalRow = findTotalRow(sheet, sectionName);
  
  if (!totalRow) return null;
  
  let maxValue = 0;
  let maxMonth = '';
  
  for (let col = 2; col <= 13; col++) {
    const value = sheet.getRange(totalRow, col).getValue();
    if (typeof value === 'number' && value > maxValue) {
      maxValue = value;
      maxMonth = MONTHS[col - 2];
    }
  }
  
  return { month: maxMonth, value: maxValue };
}

/**
 * Encuentra el mes con menor valor
 */
function findMinMonth(sheet, sectionName) {
  const totalRow = findTotalRow(sheet, sectionName);
  
  if (!totalRow) return null;
  
  let minValue = Infinity;
  let minMonth = '';
  
  for (let col = 2; col <= 13; col++) {
    const value = sheet.getRange(totalRow, col).getValue();
    if (typeof value === 'number' && value > 0 && value < minValue) {
      minValue = value;
      minMonth = MONTHS[col - 2];
    }
  }
  
  return minValue !== Infinity ? { month: minMonth, value: minValue } : null;
}

/**
 * Aplica formato condicional a las celdas
 */
function applyConditionalFormatting() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  
  if (!sheet) return;
  
  // Formato para valores negativos
  const expensesSection = findSection(sheet, 'Expenses');
  
  if (expensesSection) {
    const range = sheet.getRange(expensesSection.startRow + 1, 2, expensesSection.endRow - expensesSection.startRow - 2, 15);
    
    const rule = SpreadsheetApp.newConditionalFormatRule()
      .whenNumberGreaterThan(0)
      .setBackground('#fff3cd')
      .setRanges([range])
      .build();
    
    const rules = sheet.getConditionalFormatRules();
    rules.push(rule);
    sheet.setConditionalFormatRules(rules);
  }
}

/**
 * Genera un reporte de análisis
 */
function generateAnalysisReport() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  const ui = SpreadsheetApp.getUi();
  
  if (!sheet) {
    ui.alert('⚠️ No se encontró la hoja de presupuesto');
    return;
  }
  
  // Calcular promedios
  const avgIncome = calculateMonthlyAverage(sheet, 'Income');
  const avgExpenses = calculateMonthlyAverage(sheet, 'Expenses');
  const avgSavings = calculateMonthlyAverage(sheet, 'Savings');
  
  // Encontrar máximos y mínimos
  const maxIncome = findMaxMonth(sheet, 'Income');
  const minIncome = findMinMonth(sheet, 'Income');
  const maxExpenses = findMaxMonth(sheet, 'Expenses');
  const minExpenses = findMinMonth(sheet, 'Expenses');
  
  const report = 
    '📊 REPORTE DE ANÁLISIS\n\n' +
    '💰 PROMEDIOS MENSUALES:\n' +
    '• Ingresos: $' + formatNumber(avgIncome) + '\n' +
    '• Gastos: $' + formatNumber(avgExpenses) + '\n' +
    '• Ahorros: $' + formatNumber(avgSavings) + '\n\n' +
    '📈 INGRESOS:\n' +
    '• Mayor: ' + (maxIncome ? maxIncome.month + ' ($' + formatNumber(maxIncome.value) + ')' : 'N/A') + '\n' +
    '• Menor: ' + (minIncome ? minIncome.month + ' ($' + formatNumber(minIncome.value) + ')' : 'N/A') + '\n\n' +
    '📉 GASTOS:\n' +
    '• Mayor: ' + (maxExpenses ? maxExpenses.month + ' ($' + formatNumber(maxExpenses.value) + ')' : 'N/A') + '\n' +
    '• Menor: ' + (minExpenses ? minExpenses.month + ' ($' + formatNumber(minExpenses.value) + ')' : 'N/A') + '\n\n' +
    '💡 ÍNDICE DE AHORRO:\n' +
    '• ' + (avgIncome > 0 ? ((avgSavings / avgIncome) * 100).toFixed(2) + '%' : 'N/A');
  
  ui.alert(report);
}

/**
 * Proyecta valores futuros basados en tendencias
 */
function projectFutureValues() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  const ui = SpreadsheetApp.getUi();
  
  if (!sheet) {
    ui.alert('⚠️ No se encontró la hoja de presupuesto');
    return;
  }
  
  const avgIncome = calculateMonthlyAverage(sheet, 'Income');
  const avgExpenses = calculateMonthlyAverage(sheet, 'Expenses');
  const avgSavings = calculateMonthlyAverage(sheet, 'Savings');
  
  const monthsAhead = 12;
  const projectedIncome = avgIncome * monthsAhead;
  const projectedExpenses = avgExpenses * monthsAhead;
  const projectedSavings = avgSavings * monthsAhead;
  
  const projection = 
    '🔮 PROYECCIÓN A 12 MESES\n\n' +
    'Basado en promedios actuales:\n\n' +
    '💰 Ingresos proyectados: $' + formatNumber(projectedIncome) + '\n' +
    '💳 Gastos proyectados: $' + formatNumber(projectedExpenses) + '\n' +
    '🏦 Ahorros proyectados: $' + formatNumber(projectedSavings) + '\n\n' +
    '💵 Balance proyectado: $' + formatNumber(projectedIncome - projectedExpenses - projectedSavings);
  
  ui.alert(projection);
}


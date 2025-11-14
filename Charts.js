/**
 * GESTOR DE GRÁFICOS
 * Funciones para crear y actualizar gráficos interactivos
 */

/**
 * Inicializa la hoja de gráficos con dashboards
 */
function initializeChartsSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAMES.CHARTS);
  
  sheet.clear();
  
  // Título
  sheet.getRange('A1').setValue('📊 Dashboard de Presupuesto');
  sheet.getRange('A1').setFontSize(18).setFontWeight('bold').setBackground(SECTION_COLORS.HEADER).setFontColor('#ffffff');
  sheet.getRange('A1:F1').merge();
  
  // Crear todos los gráficos
  createMonthlyIncomeExpensesChart(sheet);
  createCategoryBreakdownChart(sheet);
  createSavingsProgressChart(sheet);
  createAnnualComparisonChart(sheet);
}

/**
 * Crea gráfico de ingresos vs gastos mensuales
 */
function createMonthlyIncomeExpensesChart(sheet) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const budgetSheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  
  if (!budgetSheet) return;
  
  // Encontrar las filas de totales
  const incomeTotal = findTotalRow(budgetSheet, 'Income');
  const expensesTotal = findTotalRow(budgetSheet, 'Expenses');
  
  if (!incomeTotal || !expensesTotal) return;
  
  // Crear el gráfico
  const chart = sheet.newChart()
    .setChartType(Charts.ChartType.COLUMN)
    .addRange(budgetSheet.getRange('B5:M5')) // Meses (encabezados)
    .addRange(budgetSheet.getRange(`B${incomeTotal}:M${incomeTotal}`)) // Ingresos
    .addRange(budgetSheet.getRange(`B${expensesTotal}:M${expensesTotal}`)) // Gastos
    .setPosition(3, 1, 0, 0)
    .setOption('title', 'Ingresos vs Gastos Mensuales')
    .setOption('width', 600)
    .setOption('height', 400)
    .setOption('legend', {position: 'bottom'})
    .setOption('series', {
      0: {color: SECTION_COLORS.INCOME, name: 'Ingresos'},
      1: {color: SECTION_COLORS.EXPENSES, name: 'Gastos'}
    })
    .build();
  
  sheet.insertChart(chart);
}

/**
 * Crea gráfico circular de desglose de gastos
 */
function createCategoryBreakdownChart(sheet) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const budgetSheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  
  if (!budgetSheet) return;
  
  const section = findSection(budgetSheet, 'Expenses');
  
  if (!section) return;
  
  // Crear rango de datos (categoría y total 2024)
  const startRow = section.startRow + 1;
  const endRow = section.endRow - 2; // Excluir "Enter..." y "Total"
  
  const chart = sheet.newChart()
    .setChartType(Charts.ChartType.PIE)
    .addRange(budgetSheet.getRange(`A${startRow}:A${endRow}`)) // Categorías
    .addRange(budgetSheet.getRange(`N${startRow}:N${endRow}`)) // Totales 2024
    .setPosition(3, 7, 0, 0)
    .setOption('title', 'Desglose de Gastos por Categoría')
    .setOption('width', 500)
    .setOption('height', 400)
    .setOption('pieSliceText', 'percentage')
    .setOption('legend', {position: 'right'})
    .build();
  
  sheet.insertChart(chart);
}

/**
 * Crea gráfico de progreso de ahorros
 */
function createSavingsProgressChart(sheet) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const budgetSheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  
  if (!budgetSheet) return;
  
  const savingsTotal = findTotalRow(budgetSheet, 'Savings');
  
  if (!savingsTotal) return;
  
  const chart = sheet.newChart()
    .setChartType(Charts.ChartType.LINE)
    .addRange(budgetSheet.getRange('B5:M5')) // Meses
    .addRange(budgetSheet.getRange(`B${savingsTotal}:M${savingsTotal}`)) // Ahorros
    .setPosition(23, 1, 0, 0)
    .setOption('title', 'Progreso de Ahorros Mensual')
    .setOption('width', 600)
    .setOption('height', 350)
    .setOption('curveType', 'function')
    .setOption('legend', {position: 'bottom'})
    .setOption('series', {
      0: {color: SECTION_COLORS.SAVINGS, name: 'Ahorros'}
    })
    .build();
  
  sheet.insertChart(chart);
}

/**
 * Crea gráfico de comparación anual
 */
function createAnnualComparisonChart(sheet) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const budgetSheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  
  if (!budgetSheet) return;
  
  const incomeTotal = findTotalRow(budgetSheet, 'Income');
  const expensesTotal = findTotalRow(budgetSheet, 'Expenses');
  const savingsTotal = findTotalRow(budgetSheet, 'Savings');
  
  if (!incomeTotal || !expensesTotal || !savingsTotal) return;
  
  const chart = sheet.newChart()
    .setChartType(Charts.ChartType.COLUMN)
    .addRange(budgetSheet.getRange('N5:P5')) // Años
    .addRange(budgetSheet.getRange(`N${incomeTotal}:P${incomeTotal}`)) // Ingresos
    .addRange(budgetSheet.getRange(`N${expensesTotal}:P${expensesTotal}`)) // Gastos
    .addRange(budgetSheet.getRange(`N${savingsTotal}:P${savingsTotal}`)) // Ahorros
    .setPosition(23, 7, 0, 0)
    .setOption('title', 'Comparación Anual')
    .setOption('width', 500)
    .setOption('height', 350)
    .setOption('legend', {position: 'bottom'})
    .setOption('series', {
      0: {color: SECTION_COLORS.INCOME, name: 'Ingresos'},
      1: {color: SECTION_COLORS.EXPENSES, name: 'Gastos'},
      2: {color: SECTION_COLORS.SAVINGS, name: 'Ahorros'}
    })
    .build();
  
  sheet.insertChart(chart);
}

/**
 * Encuentra la fila de total de una sección
 */
function findTotalRow(sheet, sectionName) {
  const section = findSection(sheet, sectionName);
  
  if (!section) return null;
  
  const data = sheet.getDataRange().getValues();
  
  for (let i = section.startRow; i < section.endRow; i++) {
    if (data[i - 1][0] === 'Total') {
      return i;
    }
  }
  
  return null;
}

/**
 * Actualiza todos los gráficos
 */
function updateCharts() {
  const ui = SpreadsheetApp.getUi();
  
  try {
    initializeChartsSheet();
    ui.alert('✅ Gráficos actualizados correctamente');
  } catch (error) {
    ui.alert('❌ Error al actualizar gráficos: ' + error.toString());
  }
}


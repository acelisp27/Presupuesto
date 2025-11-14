/**
 * DASHBOARD PRINCIPAL
 * Replica el diseño y funcionalidad del Budget Dashboard de Excel
 */

/**
 * Inicializa el Dashboard completo
 */
function initializeDashboard() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const dashboardSheet = createSheet(ss, 'Budget Dashboard');
  
  dashboardSheet.clear();
  
  // Configurar hoja
  setupDashboardLayout(dashboardSheet);
  
  // Crear secciones
  createDashboardHeader(dashboardSheet);
  createMetricsCards(dashboardSheet);
  createBreakDownTable(dashboardSheet);
  createSummarySection(dashboardSheet);
  
  // Formatear
  formatDashboard(dashboardSheet);
}

/**
 * Configura el layout básico del dashboard
 */
function setupDashboardLayout(sheet) {
  // Título principal
  sheet.getRange('A1:P1').merge();
  sheet.getRange('A1').setValue('BUDGET DASHBOARD');
  sheet.getRange('A1')
    .setBackground('#2c3e50')
    .setFontColor('#ffffff')
    .setFontSize(18)
    .setFontWeight('bold')
    .setVerticalAlignment('middle')
    .setHorizontalAlignment('left');
  
  // Ajustar alturas de filas
  sheet.setRowHeight(1, 50);
  
  // Ajustar anchos de columnas
  for (let i = 1; i <= 16; i++) {
    sheet.setColumnWidth(i, 100);
  }
}

/**
 * Crea el header con selectores de año y período
 */
function createDashboardHeader(sheet) {
  // Selected Year & Period
  sheet.getRange('A3').setValue('Selected Year & Period');
  sheet.getRange('A3')
    .setFontWeight('bold')
    .setHorizontalAlignment('center')
    .setBackground('#ecf0f1');
  
  sheet.getRange('A3:C3').merge();
  
  // Selector de Año
  const currentYear = getCurrentYear();
  sheet.getRange('A4').setValue('Year:');
  sheet.getRange('B4').setValue(currentYear);
  
  const yearRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(YEARS, true)
    .build();
  sheet.getRange('B4').setDataValidation(yearRule);
  sheet.getRange('B4').setBackground('#90ee90');
  
  // Selector de Período
  sheet.getRange('A5').setValue('Period:');
  sheet.getRange('B5').setValue('Total Year');
  
  const periodRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(['Total Year', 'Q1', 'Q2', 'Q3', 'Q4', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], true)
    .build();
  sheet.getRange('B5').setDataValidation(periodRule);
  sheet.getRange('B5').setBackground('#90ee90');
}

/**
 * Crea las tarjetas de métricas principales
 */
function createMetricsCards(sheet) {
  const budgetSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  
  if (!budgetSheet) return;
  
  // Calcular métricas
  const metrics = calculateDashboardMetrics(budgetSheet);
  
  // CARD 1: Period Completed
  createMetricCard(sheet, 'E3', 'Period Completed', metrics.periodCompleted + '%', '#ecf0f1');
  
  // CARD 2: Period Tracking Balance
  createMetricCard(sheet, 'H3', 'Period Tracking Balance', 
    formatCurrency(metrics.trackingBalance) + '\nof tracked income left to be allocated', 
    '#fff3cd');
  
  // CARD 3: Period Savings Balance
  createMetricCard(sheet, 'K3', 'Period Savings Balance', 
    'You are saving: ' + metrics.savingsPercent + '%\nof your income', 
    '#d1ecf1');
}

/**
 * Crea una tarjeta de métrica individual
 */
function createMetricCard(sheet, startCell, title, value, backgroundColor) {
  const range = sheet.getRange(startCell);
  const row = range.getRow();
  const col = range.getColumn();
  
  // Título
  sheet.getRange(row, col, 1, 2).merge();
  sheet.getRange(row, col).setValue(title);
  sheet.getRange(row, col)
    .setFontWeight('bold')
    .setFontSize(10)
    .setHorizontalAlignment('center')
    .setBackground('#95a5a6')
    .setFontColor('#ffffff');
  
  // Valor
  sheet.getRange(row + 1, col, 2, 2).merge();
  sheet.getRange(row + 1, col).setValue(value);
  sheet.getRange(row + 1, col)
    .setFontSize(16)
    .setFontWeight('bold')
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle')
    .setBackground(backgroundColor);
  
  // Ajustar altura
  sheet.setRowHeight(row + 1, 50);
}

/**
 * Calcula las métricas del dashboard
 */
function calculateDashboardMetrics(budgetSheet) {
  const currentMonth = new Date().getMonth() + 1; // 1-12
  const periodCompleted = Math.round((currentMonth / 12) * 100);
  
  // Obtener totales
  const incomeTotal = getTotalForSection(budgetSheet, 'Income', 14); // Total 2024
  const expensesTotal = getTotalForSection(budgetSheet, 'Expenses', 14);
  const savingsTotal = getTotalForSection(budgetSheet, 'Savings', 14);
  
  const trackingBalance = incomeTotal - expensesTotal - savingsTotal;
  const savingsPercent = incomeTotal > 0 ? Math.round((savingsTotal / incomeTotal) * 100) : 0;
  
  return {
    periodCompleted: periodCompleted,
    trackingBalance: trackingBalance,
    savingsPercent: savingsPercent
  };
}

/**
 * Crea la tabla Break Down
 */
function createBreakDownTable(sheet) {
  const budgetSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  
  if (!budgetSheet) return;
  
  const startRow = 7;
  
  // Título de la tabla
  sheet.getRange(startRow, 1, 1, 7).merge();
  sheet.getRange(startRow, 1).setValue('Break Down - 2024 (Total Year)');
  sheet.getRange(startRow, 1)
    .setBackground('#2c3e50')
    .setFontColor('#ffffff')
    .setFontWeight('bold')
    .setHorizontalAlignment('center');
  
  // Encabezados de columnas
  const headers = ['', 'Tracked', 'Budget', '% Compl.', 'Remaining', 'Excess'];
  sheet.getRange(startRow + 1, 1, 1, 6).setValues([headers]);
  sheet.getRange(startRow + 1, 1, 1, 6)
    .setBackground('#7f8c8d')
    .setFontColor('#ffffff')
    .setFontWeight('bold')
    .setHorizontalAlignment('center');
  
  let currentRow = startRow + 2;
  
  // INCOME SECTION
  currentRow = createBreakDownSection(sheet, budgetSheet, 'Income', currentRow, SECTION_COLORS.INCOME);
  currentRow += 1;
  
  // EXPENSES SECTION
  currentRow = createBreakDownSection(sheet, budgetSheet, 'Expenses', currentRow, SECTION_COLORS.EXPENSES);
  currentRow += 1;
  
  // SAVINGS SECTION
  currentRow = createBreakDownSection(sheet, budgetSheet, 'Savings', currentRow, SECTION_COLORS.SAVINGS);
}

/**
 * Crea una sección de la tabla Break Down
 */
function createBreakDownSection(sheet, budgetSheet, sectionName, startRow, color) {
  // Encabezado de sección
  sheet.getRange(startRow, 1).setValue(sectionName);
  sheet.getRange(startRow, 1, 1, 6)
    .setBackground(color)
    .setFontWeight('bold')
    .setFontColor('#ffffff');
  
  startRow++;
  
  // Obtener datos de categorías
  const sectionData = getSectionData(budgetSheet, sectionName);
  
  // Insertar cada categoría
  sectionData.forEach((row, index) => {
    const categoryName = row[0];
    const tracked = row[13]; // Total 2024
    const budget = 0; // Necesitarías una columna de presupuesto
    const percentComplete = budget > 0 ? ((tracked / budget) * 100).toFixed(2) + '%' : '-';
    const remaining = budget > 0 ? budget - tracked : '-';
    const excess = tracked > budget && budget > 0 ? tracked - budget : '-';
    
    sheet.getRange(startRow + index, 1, 1, 6).setValues([[
      categoryName,
      tracked,
      budget || '-',
      percentComplete,
      remaining,
      excess
    ]]);
    
    // Formato de moneda
    sheet.getRange(startRow + index, 2, 1, 2).setNumberFormat(CURRENCY_FORMAT);
    if (typeof remaining === 'number') {
      sheet.getRange(startRow + index, 5).setNumberFormat(CURRENCY_FORMAT);
    }
    if (typeof excess === 'number') {
      sheet.getRange(startRow + index, 6).setNumberFormat(CURRENCY_FORMAT);
    }
    
    // Color de fondo alternado
    const bgColor = index % 2 === 0 ? '#ffffff' : lightenColor(color);
    sheet.getRange(startRow + index, 1, 1, 6).setBackground(bgColor);
  });
  
  const dataRows = sectionData.length;
  
  // Fila de Total
  const totalRow = startRow + dataRows;
  const totalTracked = getTotalForSection(budgetSheet, sectionName, 14);
  
  sheet.getRange(totalRow, 1).setValue('Total');
  sheet.getRange(totalRow, 2).setValue(totalTracked);
  sheet.getRange(totalRow, 1, 1, 6)
    .setBackground(SECTION_COLORS.TOTAL)
    .setFontWeight('bold');
  sheet.getRange(totalRow, 2).setNumberFormat(CURRENCY_FORMAT);
  
  return totalRow;
}

/**
 * Crea la sección de resumen con gráficos
 */
function createSummarySection(sheet) {
  const startRow = 35;
  
  // Título
  sheet.getRange(startRow, 1, 1, 16).merge();
  sheet.getRange(startRow, 1).setValue('Summary - 2024 (Total Year)');
  sheet.getRange(startRow, 1)
    .setBackground('#2c3e50')
    .setFontColor('#ffffff')
    .setFontWeight('bold')
    .setHorizontalAlignment('center');
  
  // Los gráficos se crearán con createDashboardCharts()
}

/**
 * Crea los gráficos del dashboard
 */
function createDashboardCharts() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const dashboardSheet = ss.getSheetByName('Budget Dashboard');
  const budgetSheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  
  if (!dashboardSheet || !budgetSheet) return;
  
  // Limpiar gráficos existentes
  const charts = dashboardSheet.getCharts();
  charts.forEach(chart => dashboardSheet.removeChart(chart));
  
  // 1. Income Categories (Donut Chart)
  createDashboardDonutChart(dashboardSheet, budgetSheet, 'Income', 37, 1, 'Income Categories (Tracked)');
  
  // 2. Expenses Categories (Donut Chart)
  createDashboardDonutChart(dashboardSheet, budgetSheet, 'Expenses', 37, 6, 'Expenses Categories (Tracked)');
  
  // 3. Savings Categories (Donut Chart)
  createDashboardDonutChart(dashboardSheet, budgetSheet, 'Savings', 37, 11, 'Savings Categories (Tracked)');
  
  // 4. Tracked vs Budget (Bar Chart) - Comparación mensual
  createTrackedVsBudgetChart(dashboardSheet, budgetSheet, 52, 1);
}

/**
 * Crea un gráfico donut para una sección
 */
function createDashboardDonutChart(dashboardSheet, budgetSheet, sectionName, row, col, title) {
  const section = findSection(budgetSheet, sectionName);
  
  if (!section) return;
  
  const startRow = section.startRow + 1;
  const endRow = section.endRow - 2;
  
  // Determinar color base según sección
  let baseColor;
  switch(sectionName) {
    case 'Income':
      baseColor = SECTION_COLORS.INCOME;
      break;
    case 'Expenses':
      baseColor = SECTION_COLORS.EXPENSES;
      break;
    case 'Savings':
      baseColor = SECTION_COLORS.SAVINGS;
      break;
    default:
      baseColor = '#95a5a6';
  }
  
  const chart = dashboardSheet.newChart()
    .setChartType(Charts.ChartType.PIE)
    .addRange(budgetSheet.getRange(`A${startRow}:A${endRow}`))
    .addRange(budgetSheet.getRange(`N${startRow}:N${endRow}`))
    .setPosition(row, col, 0, 0)
    .setOption('title', title)
    .setOption('width', 400)
    .setOption('height', 300)
    .setOption('pieHole', 0.6) // Donut chart
    .setOption('legend', {position: 'right', textStyle: {fontSize: 10}})
    .setOption('chartArea', {width: '90%', height: '80%'})
    .setOption('pieSliceText', 'none')
    .setOption('colors', generateColorPalette(baseColor, endRow - startRow + 1))
    .build();
  
  dashboardSheet.insertChart(chart);
}

/**
 * Crea el gráfico de barras comparativo (Tracked vs Budget)
 */
function createTrackedVsBudgetChart(dashboardSheet, budgetSheet, row, col) {
  const incomeTotal = findTotalRow(budgetSheet, 'Income');
  const expensesTotal = findTotalRow(budgetSheet, 'Expenses');
  const savingsTotal = findTotalRow(budgetSheet, 'Savings');
  
  if (!incomeTotal || !expensesTotal) return;
  
  const chart = dashboardSheet.newChart()
    .setChartType(Charts.ChartType.COLUMN)
    .addRange(budgetSheet.getRange('B5:M5')) // Meses
    .addRange(budgetSheet.getRange(`B${incomeTotal}:M${incomeTotal}`))
    .addRange(budgetSheet.getRange(`B${expensesTotal}:M${expensesTotal}`))
    .setPosition(row, col, 0, 0)
    .setOption('title', 'Tracked (vs. Budget)')
    .setOption('width', 900)
    .setOption('height', 350)
    .setOption('legend', {position: 'top'})
    .setOption('series', {
      0: {color: SECTION_COLORS.INCOME, name: 'Income'},
      1: {color: SECTION_COLORS.EXPENSES, name: 'Expenses'}
    })
    .setOption('vAxis', {
      title: 'Amount',
      format: '$#,##0',
      gridlines: {count: 5}
    })
    .setOption('hAxis', {
      title: 'Month'
    })
    .setOption('chartArea', {width: '85%', height: '70%'})
    .build();
  
  dashboardSheet.insertChart(chart);
  
  // Agregar línea de checkboxes para filtrar
  dashboardSheet.getRange(row - 1, col, 1, 4).setValues([['☑ Income', '☑ Expenses', '☑ Savings', '☑ Budget']]);
  dashboardSheet.getRange(row - 1, col, 1, 4)
    .setFontWeight('bold')
    .setFontSize(9);
}

/**
 * Genera una paleta de colores basada en un color base
 */
function generateColorPalette(baseColor, count) {
  const colors = [];
  
  // Convertir hex a HSL para generar variaciones
  const hex = baseColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16) / 255;
  const g = parseInt(hex.substr(2, 2), 16) / 255;
  const b = parseInt(hex.substr(4, 2), 16) / 255;
  
  for (let i = 0; i < count; i++) {
    const lightness = 0.3 + (0.5 * i / count);
    const newColor = adjustColorLightness(baseColor, lightness);
    colors.push(newColor);
  }
  
  return colors;
}

/**
 * Ajusta la luminosidad de un color
 */
function adjustColorLightness(color, lightness) {
  const hex = color.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  
  const newR = Math.round(r * lightness);
  const newG = Math.round(g * lightness);
  const newB = Math.round(b * lightness);
  
  return '#' + 
    ('0' + newR.toString(16)).slice(-2) +
    ('0' + newG.toString(16)).slice(-2) +
    ('0' + newB.toString(16)).slice(-2);
}

/**
 * Formatea el dashboard completo
 */
function formatDashboard(sheet) {
  // Congelar las primeras 2 filas
  sheet.setFrozenRows(2);
  
  // Ajustar zoom
  // Note: setZoom no está disponible en todos los contextos
  
  // Bordes
  const maxRow = sheet.getMaxRows();
  const maxCol = sheet.getMaxColumns();
  
  // Aplicar bordes a las secciones principales
  applyBorders(sheet, 3, 1, 3, 3); // Year & Period selector
  applyBorders(sheet, 3, 5, 3, 2); // Card 1
  applyBorders(sheet, 3, 8, 3, 2); // Card 2
  applyBorders(sheet, 3, 11, 3, 2); // Card 3
}

/**
 * Aplica bordes a un rango
 */
function applyBorders(sheet, row, col, numRows, numCols) {
  const range = sheet.getRange(row, col, numRows, numCols);
  range.setBorder(true, true, true, true, true, true, '#000000', SpreadsheetApp.BorderStyle.SOLID);
}

/**
 * Formatea un valor como moneda
 */
function formatCurrency(value) {
  return '$' + value.toFixed(3).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/**
 * Actualiza el dashboard completo
 */
function updateDashboard() {
  const ui = SpreadsheetApp.getUi();
  
  try {
    initializeDashboard();
    createDashboardCharts();
    ui.alert('✅ Dashboard actualizado correctamente');
  } catch (error) {
    ui.alert('❌ Error al actualizar dashboard: ' + error.toString());
  }
}

/**
 * Abre el dashboard en una nueva pestaña
 */
function openDashboard() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let dashboardSheet = ss.getSheetByName('Budget Dashboard');
  
  if (!dashboardSheet) {
    const ui = SpreadsheetApp.getUi();
    const response = ui.alert(
      'Dashboard no encontrado',
      '¿Desea crear el Dashboard ahora?',
      ui.ButtonSet.YES_NO
    );
    
    if (response === ui.Button.YES) {
      updateDashboard();
      dashboardSheet = ss.getSheetByName('Budget Dashboard');
    } else {
      return;
    }
  }
  
  ss.setActiveSheet(dashboardSheet);
}


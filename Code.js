/**
 * CÓDIGO PRINCIPAL DEL PRESUPUESTO
 * Apps Script para Google Sheets - Budget Planner
 */

/**
 * Función que se ejecuta al abrir la hoja de cálculo
 * Crea el menú personalizado
 */
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('📊 Presupuesto')
    .addItem('🏗️ Inicializar Presupuesto', 'initializeBudget')
    .addSeparator()
    .addItem('🚀 Abrir App Web', 'openBudgetApp')
    .addSeparator()
    .addSubMenu(ui.createMenu('📊 Dashboard')
      .addItem('Abrir Dashboard (Hoja)', 'openDashboard')
      .addItem('Abrir Dashboard HTML', 'openHTMLDashboard')
      .addItem('Actualizar Dashboard', 'updateDashboard'))
    .addSeparator()
    .addSubMenu(ui.createMenu('➕ Agregar Línea')
      .addItem('💰 Agregar Ingreso', 'addIncomeRow')
      .addItem('💳 Agregar Gasto', 'addExpenseRow')
      .addItem('🏦 Agregar Ahorro', 'addSavingRow'))
    .addSeparator()
    .addSubMenu(ui.createMenu('🗑️ Eliminar Línea')
      .addItem('Eliminar Línea Seleccionada', 'deleteSelectedRow'))
    .addSeparator()
    .addItem('📈 Actualizar Gráficos', 'updateCharts')
    .addItem('🔄 Cambiar Año', 'changeYearDialog')
    .addSeparator()
    .addSubMenu(ui.createMenu('📊 Reportes')
      .addItem('Resumen del Presupuesto', 'showBudgetSummary')
      .addItem('Análisis Detallado', 'generateAnalysisReport')
      .addItem('Proyección Futura', 'projectFutureValues'))
    .addSeparator()
    .addSubMenu(ui.createMenu('🔧 Herramientas')
      .addItem('Validar Sistema', 'runFullDiagnostic')
      .addItem('Reparar Fórmulas', 'repairFormulas')
      .addItem('Limpiar Datos de Prueba', 'clearTestData')
      .addItem('Exportar Diagnóstico', 'exportDiagnosticReport'))
    .addSeparator()
    .addItem('⚙️ Configurar Categorías', 'manageCategoriesDialog')
    .addItem('📄 Exportar a PDF', 'exportToPDF')
    .addItem('❓ Ayuda', 'showHelp')
    .addToUi();
}

/**
 * Inicializa la estructura completa del presupuesto
 */
function initializeBudget() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  try {
    // Crear hojas si no existen
    createSheet(ss, SHEET_NAMES.BUDGET_PLANNING);
    createSheet(ss, SHEET_NAMES.CATEGORIES);
    createSheet(ss, SHEET_NAMES.CHARTS);
    createSheet(ss, SHEET_NAMES.SETTINGS);
    createSheet(ss, 'Budget Dashboard');
    createSheet(ss, 'Budget Tracking'); // Nueva hoja para transacciones
    
    // Inicializar hojas
    initializeCategoriesSheet();
    initializeSettingsSheet();
    initializeBudgetPlanningSheet();
    initializeChartsSheet();
    initializeDashboard();
    createDashboardCharts();
    initializeTrackingSheet(); // Nueva función
    
    SpreadsheetApp.getUi().alert('✅ Presupuesto inicializado correctamente');
  } catch (error) {
    SpreadsheetApp.getUi().alert('❌ Error al inicializar: ' + error.toString());
  }
}

/**
 * Crea una hoja si no existe
 */
function createSheet(ss, sheetName) {
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }
  return sheet;
}

/**
 * Inicializa la hoja de categorías
 */
function initializeCategoriesSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAMES.CATEGORIES);
  
  sheet.clear();
  
  // Encabezados
  sheet.getRange('A1:C1').setValues([['Tipo', 'Categoría', 'Descripción']]);
  sheet.getRange('A1:C1').setBackground('#2c3e50').setFontColor('#ffffff').setFontWeight('bold');
  
  let row = 2;
  
  // Ingresos
  DEFAULT_CATEGORIES.INCOME.forEach(category => {
    sheet.getRange(row, 1, 1, 3).setValues([['Income', category, '']]);
    sheet.getRange(row, 1, 1, 3).setBackground(SECTION_COLORS.INCOME);
    row++;
  });
  
  // Gastos
  DEFAULT_CATEGORIES.EXPENSES.forEach(category => {
    sheet.getRange(row, 1, 1, 3).setValues([['Expenses', category, '']]);
    sheet.getRange(row, 1, 1, 3).setBackground(SECTION_COLORS.EXPENSES);
    row++;
  });
  
  // Ahorros
  DEFAULT_CATEGORIES.SAVINGS.forEach(category => {
    sheet.getRange(row, 1, 1, 3).setValues([['Savings', category, '']]);
    sheet.getRange(row, 1, 1, 3).setBackground(SECTION_COLORS.SAVINGS);
    row++;
  });
  
  // Ajustar columnas
  sheet.autoResizeColumns(1, 3);
}

/**
 * Inicializa la hoja de configuración
 */
function initializeSettingsSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAMES.SETTINGS);
  
  sheet.clear();
  
  // Configuraciones
  const settings = [
    ['Configuración', 'Valor'],
    ['Año Actual', '2024'],
    ['Moneda', 'USD'],
    ['Formato', '$#,##0.000'],
    ['Presupuesto Inicial', '416502']
  ];
  
  sheet.getRange(1, 1, settings.length, 2).setValues(settings);
  sheet.getRange('A1:B1').setBackground('#2c3e50').setFontColor('#ffffff').setFontWeight('bold');
  sheet.autoResizeColumns(1, 2);
}

/**
 * Inicializa la hoja principal de Budget Planning
 */
function initializeBudgetPlanningSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  
  sheet.clear();
  
  // Título principal
  sheet.getRange('A1').setValue('Budget Planning');
  sheet.getRange('A1').setFontSize(20).setFontWeight('bold').setBackground(SECTION_COLORS.HEADER).setFontColor('#ffffff');
  
  // Selector de año y texto
  sheet.getRange('A3').setValue('Define Starting Year in Settings');
  sheet.getRange('C4').setValue('To be allocated:');
  
  // Crear lista desplegable de años en D4
  const yearRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(YEARS, true)
    .build();
  sheet.getRange('D4').setDataValidation(yearRule).setValue(2024);
  
  // Encabezado de meses - Fila 5
  const currentYear = getCurrentYear();
  const headers = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Total', '2025', '2026'];
  sheet.getRange(5, 1, 1, headers.length).setValues([headers]);
  sheet.getRange(5, 1, 1, headers.length).setBackground(SECTION_COLORS.HEADER).setFontColor('#ffffff').setFontWeight('bold').setHorizontalAlignment('center');
  
  // Fila 6 con año actual en cada mes
  const yearRow = ['', currentYear, currentYear, currentYear, currentYear, currentYear, currentYear, 
                   currentYear, currentYear, currentYear, currentYear, currentYear, currentYear, 
                   currentYear, 2025, 2026];
  sheet.getRange(6, 1, 1, yearRow.length).setValues([yearRow]);
  sheet.getRange(6, 2, 1, 15).setBackground('#ecf0f1').setHorizontalAlignment('center');
  
  // Campo "To be allocated" con fórmula
  sheet.getRange('E4').setFormula('=SUM(B8:M8)-SUM(B30:M30)');
  sheet.getRange('E4').setNumberFormat(CURRENCY_FORMAT);
  
  let currentRow = 8;
  
  // SECCIÓN DE INGRESOS
  currentRow = createBudgetSection(sheet, 'Income', DEFAULT_CATEGORIES.INCOME, currentRow, SECTION_COLORS.INCOME);
  
  // Espacio
  currentRow += 2;
  
  // SECCIÓN DE GASTOS
  currentRow = createBudgetSection(sheet, 'Expenses', DEFAULT_CATEGORIES.EXPENSES, currentRow, SECTION_COLORS.EXPENSES);
  
  // Espacio
  currentRow += 2;
  
  // SECCIÓN DE AHORROS
  currentRow = createBudgetSection(sheet, 'Savings', DEFAULT_CATEGORIES.SAVINGS, currentRow, SECTION_COLORS.SAVINGS);
  
  // Formatear columnas
  sheet.setColumnWidth(1, 250);
  for (let i = 2; i <= 16; i++) {
    sheet.setColumnWidth(i, 100);
  }
  
  // Congelar filas y columnas
  sheet.setFrozenRows(6);
  sheet.setFrozenColumns(1);
}

/**
 * Crea una sección del presupuesto (Income, Expenses, Savings)
 */
function createBudgetSection(sheet, sectionName, categories, startRow, color) {
  let currentRow = startRow;
  
  // Encabezado de sección
  sheet.getRange(currentRow, 1).setValue(sectionName);
  sheet.getRange(currentRow, 1, 1, 16).setBackground(color).setFontWeight('bold').setFontColor('#ffffff');
  currentRow++;
  
  // Categorías
  categories.forEach(category => {
    sheet.getRange(currentRow, 1).setValue(category);
    sheet.getRange(currentRow, 1, 1, 16).setBackground(lightenColor(color));
    
    // Formato de moneda para las celdas de valores
    sheet.getRange(currentRow, 2, 1, 15).setNumberFormat(CURRENCY_FORMAT);
    currentRow++;
  });
  
  // Campo para agregar nueva categoría
  sheet.getRange(currentRow, 1).setValue('Enter ' + sectionName + ' Category...');
  sheet.getRange(currentRow, 1, 1, 16).setBackground('#f8f9fa').setFontStyle('italic').setFontColor('#999999');
  currentRow++;
  
  // Fila de Total
  sheet.getRange(currentRow, 1).setValue('Total');
  sheet.getRange(currentRow, 1, 1, 16).setBackground(SECTION_COLORS.TOTAL).setFontWeight('bold');
  
  // Fórmulas de suma para cada mes y totales
  const firstDataRow = startRow + 1;
  const lastDataRow = currentRow - 2;
  
  for (let col = 2; col <= 16; col++) {
    const columnLetter = getColumnLetter(col);
    const formula = `=SUM(${columnLetter}${firstDataRow}:${columnLetter}${lastDataRow})`;
    sheet.getRange(currentRow, col).setFormula(formula);
    sheet.getRange(currentRow, col).setNumberFormat(CURRENCY_FORMAT);
  }
  
  currentRow++;
  
  return currentRow;
}

/**
 * Obtiene el año actual de la configuración
 */
function getCurrentYear() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const settingsSheet = ss.getSheetByName(SHEET_NAMES.SETTINGS);
  
  if (settingsSheet) {
    const yearValue = settingsSheet.getRange('B2').getValue();
    if (yearValue) return yearValue;
  }
  
  return 2024;
}

/**
 * Convierte número de columna a letra
 */
function getColumnLetter(column) {
  let temp, letter = '';
  while (column > 0) {
    temp = (column - 1) % 26;
    letter = String.fromCharCode(temp + 65) + letter;
    column = (column - temp - 1) / 26;
  }
  return letter;
}

/**
 * Aclara un color hexadecimal
 */
function lightenColor(color) {
  // Convertir hex a RGB
  const hex = color.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  
  // Aclarar (mezclar con blanco)
  const factor = 0.7;
  const newR = Math.round(r + (255 - r) * factor);
  const newG = Math.round(g + (255 - g) * factor);
  const newB = Math.round(b + (255 - b) * factor);
  
  // Convertir de vuelta a hex
  return '#' + 
    ('0' + newR.toString(16)).slice(-2) +
    ('0' + newG.toString(16)).slice(-2) +
    ('0' + newB.toString(16)).slice(-2);
}


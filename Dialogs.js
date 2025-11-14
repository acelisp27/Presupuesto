/**
 * DIÁLOGOS Y UI
 * Funciones para manejar diálogos e interfaces de usuario
 */

/**
 * Muestra un diálogo para cambiar el año
 */
function changeYearDialog() {
  const ui = SpreadsheetApp.getUi();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const settingsSheet = ss.getSheetByName(SHEET_NAMES.SETTINGS);
  
  const currentYear = getCurrentYear();
  
  const response = ui.prompt(
    '🔄 Cambiar Año',
    'Año actual: ' + currentYear + '\n\nIngrese el nuevo año:',
    ui.ButtonSet.OK_CANCEL
  );
  
  if (response.getSelectedButton() === ui.Button.OK) {
    const newYear = response.getResponseText();
    
    if (isNaN(newYear) || newYear < 2020 || newYear > 2050) {
      ui.alert('⚠️ Por favor ingrese un año válido entre 2020 y 2050');
      return;
    }
    
    // Actualizar año en Settings
    if (settingsSheet) {
      settingsSheet.getRange('B2').setValue(parseInt(newYear));
    }
    
    // Actualizar año en Budget Planning
    updateYearInBudgetSheet(parseInt(newYear));
    
    ui.alert('✅ Año cambiado a ' + newYear);
  }
}

/**
 * Actualiza el año en la hoja de presupuesto
 */
function updateYearInBudgetSheet(year) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  
  if (!sheet) return;
  
  // Actualizar dropdown
  sheet.getRange('D4').setValue(year);
  
  // Actualizar fila 6 con el nuevo año
  for (let col = 2; col <= 13; col++) {
    sheet.getRange(6, col).setValue(year);
  }
  
  // Actualizar encabezados de años totales
  sheet.getRange(5, 14).setValue(year.toString());
  sheet.getRange(5, 15).setValue((year + 1).toString());
  sheet.getRange(5, 16).setValue((year + 2).toString());
  
  sheet.getRange(6, 14).setValue(year);
  sheet.getRange(6, 15).setValue(year + 1);
  sheet.getRange(6, 16).setValue(year + 2);
}

/**
 * Muestra un diálogo para gestionar categorías
 */
function manageCategoriesDialog() {
  const ui = SpreadsheetApp.getUi();
  
  const response = ui.alert(
    '⚙️ Gestionar Categorías',
    'Opciones disponibles:\n\n' +
    '• Para AGREGAR una categoría, use el menú "Agregar Línea"\n' +
    '• Para ELIMINAR una categoría, seleccione la fila y use "Eliminar Línea Seleccionada"\n' +
    '• Para VER todas las categorías, vaya a la hoja "Categories"\n\n' +
    '¿Desea ir a la hoja de categorías?',
    ui.ButtonSet.YES_NO
  );
  
  if (response === ui.Button.YES) {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const categoriesSheet = ss.getSheetByName(SHEET_NAMES.CATEGORIES);
    
    if (categoriesSheet) {
      ss.setActiveSheet(categoriesSheet);
    } else {
      ui.alert('⚠️ La hoja de categorías no existe. Por favor inicialice el presupuesto primero.');
    }
  }
}

/**
 * Muestra un resumen del presupuesto
 */
function showBudgetSummary() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  const ui = SpreadsheetApp.getUi();
  
  if (!sheet) {
    ui.alert('⚠️ No se encontró la hoja de presupuesto');
    return;
  }
  
  // Obtener totales
  const incomeTotal = getTotalForSection(sheet, 'Income', 14); // Columna Total 2024
  const expensesTotal = getTotalForSection(sheet, 'Expenses', 14);
  const savingsTotal = getTotalForSection(sheet, 'Savings', 14);
  
  const balance = incomeTotal - expensesTotal - savingsTotal;
  
  const summary = 
    '📊 RESUMEN DEL PRESUPUESTO\n\n' +
    '💰 Ingresos Totales: $' + formatNumber(incomeTotal) + '\n' +
    '💳 Gastos Totales: $' + formatNumber(expensesTotal) + '\n' +
    '🏦 Ahorros Totales: $' + formatNumber(savingsTotal) + '\n' +
    '━━━━━━━━━━━━━━━━━━━━━━\n' +
    '💵 Balance: $' + formatNumber(balance) + '\n\n' +
    (balance >= 0 ? '✅ Presupuesto equilibrado' : '⚠️ Gastos exceden ingresos');
  
  ui.alert(summary);
}

/**
 * Obtiene el total de una sección
 */
function getTotalForSection(sheet, sectionName, column) {
  const totalRow = findTotalRow(sheet, sectionName);
  
  if (!totalRow) return 0;
  
  const value = sheet.getRange(totalRow, column).getValue();
  return typeof value === 'number' ? value : 0;
}

/**
 * Formatea un número con separadores de miles
 */
function formatNumber(num) {
  return num.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/**
 * Exporta el presupuesto a PDF
 */
function exportToPDF() {
  const ui = SpreadsheetApp.getUi();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  
  if (!sheet) {
    ui.alert('⚠️ No se encontró la hoja de presupuesto');
    return;
  }
  
  ui.alert(
    '📄 Exportar a PDF',
    'Para exportar este presupuesto a PDF:\n\n' +
    '1. Vaya a Archivo → Descargar → PDF\n' +
    '2. Seleccione la hoja "Budget Planning"\n' +
    '3. Configure el formato (horizontal recomendado)\n' +
    '4. Haga clic en Exportar',
    ui.ButtonSet.OK
  );
}

/**
 * Muestra ayuda sobre el uso del presupuesto
 */
function showHelp() {
  const ui = SpreadsheetApp.getUi();
  
  const helpText = 
    '📖 AYUDA - PLANIFICADOR DE PRESUPUESTO\n\n' +
    '🏗️ INICIALIZAR:\n' +
    '• Use "Inicializar Presupuesto" para crear la estructura\n\n' +
    '➕ AGREGAR CATEGORÍAS:\n' +
    '• Use el menú "Agregar Línea" para cada tipo\n' +
    '• Ingrese el nombre de la categoría\n\n' +
    '✏️ INGRESAR DATOS:\n' +
    '• Haga clic en las celdas de cada mes\n' +
    '• Ingrese los montos correspondientes\n\n' +
    '📊 GRÁFICOS:\n' +
    '• Use "Actualizar Gráficos" para ver visualizaciones\n' +
    '• Vaya a la hoja "Charts Dashboard"\n\n' +
    '🔄 CAMBIAR AÑO:\n' +
    '• Use "Cambiar Año" del menú\n' +
    '• O cambie el dropdown en la celda D4\n\n' +
    '🗑️ ELIMINAR:\n' +
    '• Seleccione la fila a eliminar\n' +
    '• Use "Eliminar Línea Seleccionada"';
  
  ui.alert(helpText);
}


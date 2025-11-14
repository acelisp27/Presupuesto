/**
 * VALIDACIÓN Y DIAGNÓSTICO
 * Funciones para verificar que el sistema esté funcionando correctamente
 */

/**
 * Valida que todas las hojas existan
 */
function validateSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ui = SpreadsheetApp.getUi();
  
  const requiredSheets = [
    SHEET_NAMES.BUDGET_PLANNING,
    SHEET_NAMES.CATEGORIES,
    SHEET_NAMES.CHARTS,
    SHEET_NAMES.SETTINGS
  ];
  
  const missingSheets = [];
  const existingSheets = [];
  
  requiredSheets.forEach(sheetName => {
    if (ss.getSheetByName(sheetName)) {
      existingSheets.push('✅ ' + sheetName);
    } else {
      missingSheets.push('❌ ' + sheetName);
    }
  });
  
  let message = '📋 VALIDACIÓN DE HOJAS\n\n';
  
  if (missingSheets.length === 0) {
    message += '✅ Todas las hojas requeridas existen:\n\n';
    message += existingSheets.join('\n');
    message += '\n\n¡El sistema está correctamente configurado!';
  } else {
    message += '⚠️ Faltan las siguientes hojas:\n\n';
    message += missingSheets.join('\n');
    message += '\n\n';
    message += 'Ejecute "Inicializar Presupuesto" para crearlas.';
  }
  
  ui.alert(message);
}

/**
 * Valida que las secciones existan en Budget Planning
 */
function validateSections() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  const ui = SpreadsheetApp.getUi();
  
  if (!sheet) {
    ui.alert('❌ No se encontró la hoja Budget Planning\n\nEjecute "Inicializar Presupuesto"');
    return;
  }
  
  const sections = ['Income', 'Expenses', 'Savings'];
  const results = [];
  
  sections.forEach(sectionName => {
    const section = findSection(sheet, sectionName);
    if (section) {
      const totalRow = findTotalRow(sheet, sectionName);
      results.push('✅ ' + sectionName + ' (Fila Total: ' + totalRow + ')');
    } else {
      results.push('❌ ' + sectionName + ' - NO ENCONTRADA');
    }
  });
  
  const message = 
    '📋 VALIDACIÓN DE SECCIONES\n\n' +
    results.join('\n') +
    '\n\n' +
    (results.every(r => r.startsWith('✅')) ? 
      '¡Todas las secciones están correctas!' : 
      '⚠️ Algunas secciones faltan. Re-inicialice el presupuesto.');
  
  ui.alert(message);
}

/**
 * Cuenta las categorías en cada sección
 */
function countCategories() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  const ui = SpreadsheetApp.getUi();
  
  if (!sheet) {
    ui.alert('❌ No se encontró la hoja Budget Planning');
    return;
  }
  
  const sections = ['Income', 'Expenses', 'Savings'];
  const counts = [];
  
  sections.forEach(sectionName => {
    const data = getSectionData(sheet, sectionName);
    counts.push(sectionName + ': ' + data.length + ' categorías');
  });
  
  const message = 
    '📊 CONTEO DE CATEGORÍAS\n\n' +
    counts.join('\n') +
    '\n\n' +
    'Total: ' + counts.reduce((sum, line) => {
      const num = parseInt(line.match(/\d+/)[0]);
      return sum + num;
    }, 0) + ' categorías';
  
  ui.alert(message);
}

/**
 * Verifica la integridad de las fórmulas
 */
function validateFormulas() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  const ui = SpreadsheetApp.getUi();
  
  if (!sheet) {
    ui.alert('❌ No se encontró la hoja Budget Planning');
    return;
  }
  
  const sections = ['Income', 'Expenses', 'Savings'];
  const results = [];
  
  sections.forEach(sectionName => {
    const totalRow = findTotalRow(sheet, sectionName);
    if (totalRow) {
      const formula = sheet.getRange(totalRow, 2).getFormula();
      if (formula && formula.startsWith('=SUM')) {
        results.push('✅ ' + sectionName + ' - Fórmulas OK');
      } else {
        results.push('❌ ' + sectionName + ' - Fórmulas incorrectas');
      }
    } else {
      results.push('❌ ' + sectionName + ' - No se encontró fila Total');
    }
  });
  
  const message = 
    '🔢 VALIDACIÓN DE FÓRMULAS\n\n' +
    results.join('\n') +
    '\n\n' +
    (results.every(r => r.startsWith('✅')) ? 
      '¡Todas las fórmulas están correctas!' : 
      '⚠️ Algunas fórmulas tienen problemas.');
  
  ui.alert(message);
}

/**
 * Ejecuta diagnóstico completo
 */
function runFullDiagnostic() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ui = SpreadsheetApp.getUi();
  
  let report = '🔍 DIAGNÓSTICO COMPLETO DEL SISTEMA\n';
  report += '═══════════════════════════════════\n\n';
  
  // 1. Verificar hojas
  report += '1️⃣ HOJAS:\n';
  const requiredSheets = [
    SHEET_NAMES.BUDGET_PLANNING,
    SHEET_NAMES.CATEGORIES,
    SHEET_NAMES.CHARTS,
    SHEET_NAMES.SETTINGS
  ];
  
  let allSheetsExist = true;
  requiredSheets.forEach(sheetName => {
    const exists = ss.getSheetByName(sheetName) !== null;
    report += (exists ? '  ✅ ' : '  ❌ ') + sheetName + '\n';
    if (!exists) allSheetsExist = false;
  });
  report += '\n';
  
  if (!allSheetsExist) {
    ui.alert(report + '\n⚠️ Faltan hojas. Ejecute "Inicializar Presupuesto"');
    return;
  }
  
  // 2. Verificar secciones
  report += '2️⃣ SECCIONES:\n';
  const sheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  const sections = ['Income', 'Expenses', 'Savings'];
  
  let allSectionsExist = true;
  sections.forEach(sectionName => {
    const exists = findSection(sheet, sectionName) !== null;
    report += (exists ? '  ✅ ' : '  ❌ ') + sectionName + '\n';
    if (!exists) allSectionsExist = false;
  });
  report += '\n';
  
  // 3. Contar categorías
  report += '3️⃣ CATEGORÍAS:\n';
  let totalCategories = 0;
  sections.forEach(sectionName => {
    const data = getSectionData(sheet, sectionName);
    report += '  ' + sectionName + ': ' + data.length + '\n';
    totalCategories += data.length;
  });
  report += '  Total: ' + totalCategories + ' categorías\n\n';
  
  // 4. Verificar fórmulas
  report += '4️⃣ FÓRMULAS:\n';
  let allFormulasOK = true;
  sections.forEach(sectionName => {
    const totalRow = findTotalRow(sheet, sectionName);
    if (totalRow) {
      const formula = sheet.getRange(totalRow, 2).getFormula();
      const ok = formula && formula.startsWith('=SUM');
      report += (ok ? '  ✅ ' : '  ❌ ') + sectionName + '\n';
      if (!ok) allFormulasOK = false;
    }
  });
  report += '\n';
  
  // 5. Verificar configuración
  report += '5️⃣ CONFIGURACIÓN:\n';
  const settingsSheet = ss.getSheetByName(SHEET_NAMES.SETTINGS);
  if (settingsSheet) {
    const year = settingsSheet.getRange('B2').getValue();
    const currency = settingsSheet.getRange('B3').getValue();
    report += '  Año: ' + year + '\n';
    report += '  Moneda: ' + currency + '\n';
  } else {
    report += '  ❌ No configurado\n';
  }
  report += '\n';
  
  // 6. Verificar gráficos
  report += '6️⃣ GRÁFICOS:\n';
  const chartsSheet = ss.getSheetByName(SHEET_NAMES.CHARTS);
  if (chartsSheet) {
    const charts = chartsSheet.getCharts();
    report += '  ' + charts.length + ' gráficos encontrados\n';
  } else {
    report += '  ❌ Hoja de gráficos no encontrada\n';
  }
  report += '\n';
  
  // Resultado final
  report += '═══════════════════════════════════\n';
  
  if (allSheetsExist && allSectionsExist && allFormulasOK) {
    report += '✅ SISTEMA OPERATIVO\n';
    report += '\nTodo funciona correctamente.';
  } else {
    report += '⚠️ SE ENCONTRARON PROBLEMAS\n';
    report += '\nRecomendación: Re-inicialice el presupuesto.';
  }
  
  ui.alert(report);
}

/**
 * Repara las fórmulas de totales
 */
function repairFormulas() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  const ui = SpreadsheetApp.getUi();
  
  if (!sheet) {
    ui.alert('❌ No se encontró la hoja Budget Planning');
    return;
  }
  
  const response = ui.alert(
    '🔧 Reparar Fórmulas',
    '¿Está seguro de que desea reparar todas las fórmulas de totales?\n\n' +
    'Esto actualizará las fórmulas de suma en las filas "Total" de cada sección.',
    ui.ButtonSet.YES_NO
  );
  
  if (response !== ui.Button.YES) {
    return;
  }
  
  const sections = ['Income', 'Expenses', 'Savings'];
  let repaired = 0;
  
  sections.forEach(sectionName => {
    try {
      updateTotalFormulas(sheet, sectionName);
      repaired++;
    } catch (error) {
      Logger.log('Error reparando ' + sectionName + ': ' + error);
    }
  });
  
  ui.alert('✅ Se repararon ' + repaired + ' secciones correctamente');
}

/**
 * Limpia datos de prueba
 */
function clearTestData() {
  const ui = SpreadsheetApp.getUi();
  
  const response = ui.alert(
    '🗑️ Limpiar Datos de Prueba',
    '⚠️ ADVERTENCIA ⚠️\n\n' +
    'Esto eliminará TODOS los valores numéricos de su presupuesto,\n' +
    'pero mantendrá la estructura y categorías.\n\n' +
    '¿Está seguro de continuar?',
    ui.ButtonSet.YES_NO
  );
  
  if (response !== ui.Button.YES) {
    return;
  }
  
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  
  if (!sheet) {
    ui.alert('❌ No se encontró la hoja Budget Planning');
    return;
  }
  
  const sections = ['Income', 'Expenses', 'Savings'];
  let cleared = 0;
  
  sections.forEach(sectionName => {
    const data = getSectionData(sheet, sectionName);
    const section = findSection(sheet, sectionName);
    
    if (section && data.length > 0) {
      const startRow = section.startRow + 1;
      const numRows = data.length;
      
      // Limpiar solo las columnas de valores (B a P)
      sheet.getRange(startRow, 2, numRows, 15).clearContent();
      cleared += numRows;
    }
  });
  
  ui.alert('✅ Se limpiaron ' + cleared + ' filas de datos\n\nLas categorías y estructura se mantienen intactas.');
}

/**
 * Exporta información de diagnóstico a una nueva hoja
 */
function exportDiagnosticReport() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ui = SpreadsheetApp.getUi();
  
  // Crear o limpiar hoja de diagnóstico
  let diagnosticSheet = ss.getSheetByName('Diagnostic Report');
  if (diagnosticSheet) {
    diagnosticSheet.clear();
  } else {
    diagnosticSheet = ss.insertSheet('Diagnostic Report');
  }
  
  // Encabezado
  diagnosticSheet.getRange('A1').setValue('📋 REPORTE DE DIAGNÓSTICO');
  diagnosticSheet.getRange('A1').setFontSize(16).setFontWeight('bold');
  diagnosticSheet.getRange('A2').setValue('Generado: ' + new Date().toLocaleString());
  
  let row = 4;
  
  // Información del sistema
  diagnosticSheet.getRange(row, 1).setValue('INFORMACIÓN DEL SISTEMA');
  diagnosticSheet.getRange(row, 1).setFontWeight('bold').setBackground('#2c3e50').setFontColor('#ffffff');
  row++;
  
  diagnosticSheet.getRange(row, 1, 1, 2).setValues([['Nombre del archivo', ss.getName()]]);
  row++;
  diagnosticSheet.getRange(row, 1, 1, 2).setValues([['Número de hojas', ss.getSheets().length]]);
  row++;
  diagnosticSheet.getRange(row, 1, 1, 2).setValues([['Zona horaria', ss.getSpreadsheetTimeZone()]]);
  row += 2;
  
  // Hojas
  diagnosticSheet.getRange(row, 1).setValue('HOJAS');
  diagnosticSheet.getRange(row, 1).setFontWeight('bold').setBackground('#2c3e50').setFontColor('#ffffff');
  row++;
  
  ss.getSheets().forEach(sheet => {
    diagnosticSheet.getRange(row, 1, 1, 3).setValues([
      [sheet.getName(), sheet.getLastRow(), sheet.getLastColumn()]
    ]);
    row++;
  });
  row++;
  
  // Categorías por sección
  const budgetSheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  if (budgetSheet) {
    diagnosticSheet.getRange(row, 1).setValue('CATEGORÍAS');
    diagnosticSheet.getRange(row, 1).setFontWeight('bold').setBackground('#2c3e50').setFontColor('#ffffff');
    row++;
    
    const sections = ['Income', 'Expenses', 'Savings'];
    sections.forEach(sectionName => {
      const data = getSectionData(budgetSheet, sectionName);
      diagnosticSheet.getRange(row, 1, 1, 2).setValues([[sectionName, data.length]]);
      row++;
      
      data.forEach(categoryRow => {
        diagnosticSheet.getRange(row, 2, 1, 2).setValues([['  • ' + categoryRow[0], categoryRow[13]]]);
        row++;
      });
    });
  }
  
  // Ajustar columnas
  diagnosticSheet.autoResizeColumns(1, 3);
  
  ui.alert('✅ Reporte de diagnóstico exportado a la hoja "Diagnostic Report"');
}


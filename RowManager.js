/**
 * GESTOR DE FILAS
 * Funciones para agregar y eliminar filas dinámicamente
 */

/**
 * Encuentra la sección en la hoja
 */
function findSection(sheet, sectionName) {
  const data = sheet.getDataRange().getValues();
  
  for (let i = 0; i < data.length; i++) {
    if (data[i][0] === sectionName) {
      return {
        startRow: i + 1,
        endRow: findSectionEnd(data, i)
      };
    }
  }
  
  return null;
}

/**
 * Encuentra el final de una sección
 */
function findSectionEnd(data, startIndex) {
  for (let i = startIndex + 1; i < data.length; i++) {
    if (data[i][0] === 'Total') {
      return i + 1;
    }
  }
  return data.length;
}

/**
 * Agrega una fila de ingreso
 */
function addIncomeRow() {
  const ui = SpreadsheetApp.getUi();
  const response = ui.prompt(
    '💰 Agregar Ingreso',
    'Ingrese el nombre de la categoría de ingreso:',
    ui.ButtonSet.OK_CANCEL
  );
  
  if (response.getSelectedButton() === ui.Button.OK) {
    const categoryName = response.getResponseText();
    if (categoryName && categoryName.trim() !== '') {
      addRowToSection('Income', categoryName.trim(), SECTION_COLORS.INCOME);
      ui.alert('✅ Categoría de ingreso "' + categoryName + '" agregada correctamente');
    }
  }
}

/**
 * Agrega una fila de gasto
 */
function addExpenseRow() {
  const ui = SpreadsheetApp.getUi();
  const response = ui.prompt(
    '💳 Agregar Gasto',
    'Ingrese el nombre de la categoría de gasto:',
    ui.ButtonSet.OK_CANCEL
  );
  
  if (response.getSelectedButton() === ui.Button.OK) {
    const categoryName = response.getResponseText();
    if (categoryName && categoryName.trim() !== '') {
      addRowToSection('Expenses', categoryName.trim(), SECTION_COLORS.EXPENSES);
      ui.alert('✅ Categoría de gasto "' + categoryName + '" agregada correctamente');
    }
  }
}

/**
 * Agrega una fila de ahorro
 */
function addSavingRow() {
  const ui = SpreadsheetApp.getUi();
  const response = ui.prompt(
    '🏦 Agregar Ahorro',
    'Ingrese el nombre de la categoría de ahorro:',
    ui.ButtonSet.OK_CANCEL
  );
  
  if (response.getSelectedButton() === ui.Button.OK) {
    const categoryName = response.getResponseText();
    if (categoryName && categoryName.trim() !== '') {
      addRowToSection('Savings', categoryName.trim(), SECTION_COLORS.SAVINGS);
      ui.alert('✅ Categoría de ahorro "' + categoryName + '" agregada correctamente');
    }
  }
}

/**
 * Agrega una fila a una sección específica
 */
function addRowToSection(sectionName, categoryName, color) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  
  if (!sheet) {
    throw new Error('No se encontró la hoja de Budget Planning');
  }
  
  const section = findSection(sheet, sectionName);
  
  if (!section) {
    throw new Error('No se encontró la sección ' + sectionName);
  }
  
  // Encontrar la fila "Enter category..." o la fila de Total
  const data = sheet.getDataRange().getValues();
  let insertRow = section.endRow - 1; // Antes de la fila Total
  
  for (let i = section.startRow; i < section.endRow; i++) {
    if (data[i - 1][0] && data[i - 1][0].toString().startsWith('Enter ')) {
      insertRow = i;
      break;
    }
  }
  
  // Insertar fila
  sheet.insertRowBefore(insertRow);
  
  // Configurar la nueva fila
  sheet.getRange(insertRow, 1).setValue(categoryName);
  sheet.getRange(insertRow, 1, 1, 16).setBackground(lightenColor(color));
  sheet.getRange(insertRow, 2, 1, 15).setNumberFormat(CURRENCY_FORMAT);
  
  // Actualizar las fórmulas de Total
  updateTotalFormulas(sheet, sectionName);
  
  // Agregar a la hoja de categorías
  addCategoryToSheet(sectionName, categoryName);
}

/**
 * Actualiza las fórmulas de total de una sección
 */
function updateTotalFormulas(sheet, sectionName) {
  const section = findSection(sheet, sectionName);
  
  if (!section) return;
  
  const data = sheet.getDataRange().getValues();
  let totalRow = 0;
  
  // Encontrar la fila de Total
  for (let i = section.startRow; i < section.endRow; i++) {
    if (data[i - 1][0] === 'Total') {
      totalRow = i;
      break;
    }
  }
  
  if (totalRow === 0) return;
  
  // Encontrar primera y última fila de datos
  let firstDataRow = section.startRow + 1;
  let lastDataRow = totalRow - 1;
  
  // Saltar la fila "Enter category..."
  for (let i = totalRow - 1; i >= section.startRow; i--) {
    if (data[i - 1][0] && data[i - 1][0].toString().startsWith('Enter ')) {
      lastDataRow = i - 1;
      break;
    }
  }
  
  // Actualizar fórmulas para cada columna
  for (let col = 2; col <= 16; col++) {
    const columnLetter = getColumnLetter(col);
    const formula = `=SUM(${columnLetter}${firstDataRow}:${columnLetter}${lastDataRow})`;
    sheet.getRange(totalRow, col).setFormula(formula);
    sheet.getRange(totalRow, col).setNumberFormat(CURRENCY_FORMAT);
  }
}

/**
 * Agrega una categoría a la hoja de categorías
 */
function addCategoryToSheet(sectionType, categoryName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAMES.CATEGORIES);
  
  if (!sheet) return;
  
  const lastRow = sheet.getLastRow();
  const newRow = lastRow + 1;
  
  let color;
  switch(sectionType) {
    case 'Income':
      color = SECTION_COLORS.INCOME;
      break;
    case 'Expenses':
      color = SECTION_COLORS.EXPENSES;
      break;
    case 'Savings':
      color = SECTION_COLORS.SAVINGS;
      break;
    default:
      color = '#ffffff';
  }
  
  sheet.getRange(newRow, 1, 1, 3).setValues([[sectionType, categoryName, '']]);
  sheet.getRange(newRow, 1, 1, 3).setBackground(color);
}

/**
 * Elimina la fila seleccionada
 */
function deleteSelectedRow() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getActiveSheet();
  const ui = SpreadsheetApp.getUi();
  
  if (sheet.getName() !== SHEET_NAMES.BUDGET_PLANNING) {
    ui.alert('⚠️ Por favor, seleccione una fila en la hoja Budget Planning');
    return;
  }
  
  const activeRange = sheet.getActiveRange();
  const row = activeRange.getRow();
  const categoryName = sheet.getRange(row, 1).getValue();
  
  // Validar que no sea una fila de encabezado o total
  if (!categoryName || 
      categoryName === 'Income' || 
      categoryName === 'Expenses' || 
      categoryName === 'Savings' || 
      categoryName === 'Total' ||
      categoryName.toString().startsWith('Enter ')) {
    ui.alert('⚠️ No puede eliminar esta fila');
    return;
  }
  
  const response = ui.alert(
    '🗑️ Eliminar Categoría',
    '¿Está seguro de que desea eliminar la categoría "' + categoryName + '"?',
    ui.ButtonSet.YES_NO
  );
  
  if (response === ui.Button.YES) {
    // Determinar la sección
    const data = sheet.getDataRange().getValues();
    let sectionName = '';
    
    for (let i = row - 2; i >= 0; i--) {
      if (data[i][0] === 'Income' || data[i][0] === 'Expenses' || data[i][0] === 'Savings') {
        sectionName = data[i][0];
        break;
      }
    }
    
    // Eliminar la fila
    sheet.deleteRow(row);
    
    // Actualizar fórmulas de total
    if (sectionName) {
      updateTotalFormulas(sheet, sectionName);
    }
    
    // Eliminar de la hoja de categorías
    deleteCategoryFromSheet(categoryName);
    
    ui.alert('✅ Categoría "' + categoryName + '" eliminada correctamente');
  }
}

/**
 * Elimina una categoría de la hoja de categorías
 */
function deleteCategoryFromSheet(categoryName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAMES.CATEGORIES);
  
  if (!sheet) return;
  
  const data = sheet.getDataRange().getValues();
  
  for (let i = 1; i < data.length; i++) {
    if (data[i][1] === categoryName) {
      sheet.deleteRow(i + 1);
      break;
    }
  }
}


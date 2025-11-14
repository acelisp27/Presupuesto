/**
 * GESTOR DE TRANSACCIONES (TRACKING)
 * Maneja el registro individual de ingresos y gastos
 */

/**
 * Inicializa la hoja de Tracking
 */
function initializeTrackingSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = createSheet(ss, 'Budget Tracking');
  
  sheet.clear();
  
  // Encabezados
  const headers = ['Date', 'Type', 'Category', 'Amount', 'Details', 'Balance', 'Effective Date'];
  sheet.getRange(1, 1, 1, 7).setValues([headers]);
  sheet.getRange(1, 1, 1, 7)
    .setBackground('#2c3e50')
    .setFontColor('#ffffff')
    .setFontWeight('bold')
    .setHorizontalAlignment('center');
  
  // Freeze header
  sheet.setFrozenRows(1);
  
  // Ajustar anchos
  sheet.setColumnWidth(1, 100);  // Date
  sheet.setColumnWidth(2, 100);  // Type
  sheet.setColumnWidth(3, 200);  // Category
  sheet.setColumnWidth(4, 120);  // Amount
  sheet.setColumnWidth(5, 300);  // Details
  sheet.setColumnWidth(6, 120);  // Balance
  sheet.setColumnWidth(7, 120);  // Effective Date
  
  // Data validations
  const typeRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(['Income', 'Expenses', 'Savings'], true)
    .build();
  sheet.getRange('B2:B1000').setDataValidation(typeRule);
  
  // Formato de moneda
  sheet.getRange('D2:D1000').setNumberFormat(CURRENCY_FORMAT);
  sheet.getRange('F2:F1000').setNumberFormat(CURRENCY_FORMAT);
  
  // Formato de fecha
  sheet.getRange('A2:A1000').setNumberFormat('dd-mmm-yy');
  sheet.getRange('G2:G1000').setNumberFormat('dd-mmm-yy');
}

/**
 * Agrega una transacción al tracking
 */
function addTransaction(date, type, category, amount, details) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName('Budget Tracking');
  
  if (!sheet) {
    initializeTrackingSheet();
    sheet = ss.getSheetByName('Budget Tracking');
  }
  
  // Encontrar la última fila
  const lastRow = sheet.getLastRow();
  const newRow = lastRow + 1;
  
  // Calcular balance
  let previousBalance = 0;
  if (lastRow > 1) {
    previousBalance = sheet.getRange(lastRow, 6).getValue() || 0;
  }
  
  let newBalance = previousBalance;
  if (type === 'Income') {
    newBalance += amount;
  } else if (type === 'Expenses' || type === 'Savings') {
    newBalance -= amount;
  }
  
  // Effective date = fecha de hoy
  const effectiveDate = new Date();
  
  // Insertar datos
  sheet.getRange(newRow, 1, 1, 7).setValues([[
    new Date(date),
    type,
    category,
    amount,
    details,
    newBalance,
    effectiveDate
  ]]);
  
  // Aplicar formato según tipo
  let bgColor = '#ffffff';
  if (type === 'Income') {
    bgColor = lightenColor(SECTION_COLORS.INCOME);
  } else if (type === 'Expenses') {
    bgColor = lightenColor(SECTION_COLORS.EXPENSES);
  } else if (type === 'Savings') {
    bgColor = lightenColor(SECTION_COLORS.SAVINGS);
  }
  
  sheet.getRange(newRow, 1, 1, 7).setBackground(bgColor);
  
  return {
    success: true,
    newBalance: newBalance,
    row: newRow
  };
}

/**
 * Obtiene todas las transacciones
 */
function getAllTransactions(limit = 1000) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Budget Tracking');
  
  if (!sheet || sheet.getLastRow() <= 1) {
    return [];
  }
  
  const lastRow = Math.min(sheet.getLastRow(), limit + 1);
  const data = sheet.getRange(2, 1, lastRow - 1, 7).getValues();
  
  return data
    .filter(row => row[0]) // Filtrar filas vacías
    .map(row => ({
      date: formatDate(row[0]),
      type: row[1],
      category: row[2],
      amount: row[3],
      details: row[4],
      balance: row[5],
      effectiveDate: formatDate(row[6])
    }));
}

/**
 * Obtiene estadísticas de tracking
 */
function getTrackingStats() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Budget Tracking');
  
  if (!sheet || sheet.getLastRow() <= 1) {
    return {
      dateOfToday: formatDate(new Date()),
      dateOfLast: 'N/A',
      daysAgo: 0,
      numberOfRecords: 0,
      recordsThisYear: 0,
      totalTracking: 0,
      currentBalance: 0
    };
  }
  
  const data = sheet.getRange(2, 1, sheet.getLastRow() - 1, 7).getValues();
  const transactions = data.filter(row => row[0]);
  
  // Fecha de última transacción
  let lastDate = null;
  if (transactions.length > 0) {
    lastDate = transactions[transactions.length - 1][0];
  }
  
  // Días desde última transacción
  let daysAgo = 0;
  if (lastDate) {
    const today = new Date();
    daysAgo = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));
  }
  
  // Registros de este año
  const currentYear = new Date().getFullYear();
  const recordsThisYear = transactions.filter(row => {
    const date = new Date(row[0]);
    return date.getFullYear() === currentYear;
  }).length;
  
  // Balance actual (última fila)
  const currentBalance = transactions.length > 0 
    ? transactions[transactions.length - 1][5] 
    : 0;
  
  // Total tracking = balance actual
  const totalTracking = currentBalance;
  
  return {
    dateOfToday: formatDate(new Date()),
    dateOfLast: lastDate ? formatDate(lastDate) : 'N/A',
    daysAgo: daysAgo,
    numberOfRecords: transactions.length,
    recordsThisYear: recordsThisYear,
    totalTracking: totalTracking,
    currentBalance: currentBalance
  };
}

/**
 * Elimina una transacción
 */
function deleteTransaction(rowIndex) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Budget Tracking');
  
  if (!sheet || rowIndex < 2) {
    return { success: false, error: 'Invalid row' };
  }
  
  // Eliminar fila
  sheet.deleteRow(rowIndex);
  
  // Recalcular todos los balances
  recalculateBalances();
  
  return { success: true };
}

/**
 * Recalcula todos los balances después de cambios
 */
function recalculateBalances() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Budget Tracking');
  
  if (!sheet || sheet.getLastRow() <= 1) return;
  
  const data = sheet.getRange(2, 1, sheet.getLastRow() - 1, 5).getValues();
  let runningBalance = 0;
  
  data.forEach((row, index) => {
    if (!row[0]) return; // Skip empty rows
    
    const type = row[1];
    const amount = row[3];
    
    if (type === 'Income') {
      runningBalance += amount;
    } else if (type === 'Expenses' || type === 'Savings') {
      runningBalance -= amount;
    }
    
    // Actualizar balance en la hoja
    sheet.getRange(index + 2, 6).setValue(runningBalance);
  });
}

/**
 * Filtra transacciones por criterios
 */
function filterTransactions(filters) {
  const transactions = getAllTransactions();
  
  let filtered = transactions;
  
  // Filtrar por tipo
  if (filters.type && filters.type !== 'All') {
    filtered = filtered.filter(t => t.type === filters.type);
  }
  
  // Filtrar por categoría
  if (filters.category && filters.category !== 'All') {
    filtered = filtered.filter(t => t.category === filters.category);
  }
  
  // Filtrar por rango de fechas
  if (filters.startDate) {
    const start = new Date(filters.startDate);
    filtered = filtered.filter(t => new Date(t.date) >= start);
  }
  
  if (filters.endDate) {
    const end = new Date(filters.endDate);
    filtered = filtered.filter(t => new Date(t.date) <= end);
  }
  
  // Filtrar por monto
  if (filters.minAmount !== undefined) {
    filtered = filtered.filter(t => t.amount >= filters.minAmount);
  }
  
  if (filters.maxAmount !== undefined) {
    filtered = filtered.filter(t => t.amount <= filters.maxAmount);
  }
  
  return filtered;
}

/**
 * Obtiene categorías únicas por tipo
 */
function getCategoriesByType(type) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const categoriesSheet = ss.getSheetByName(SHEET_NAMES.CATEGORIES);
  
  if (!categoriesSheet) {
    return [];
  }
  
  const data = categoriesSheet.getDataRange().getValues();
  const categories = data
    .filter(row => row[0] === type)
    .map(row => row[1]);
  
  return categories;
}

/**
 * Formatea una fecha
 */
function formatDate(date) {
  if (!date) return '';
  
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, '0');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = months[d.getMonth()];
  const year = String(d.getFullYear()).slice(-2);
  
  return `${day}-${month}-${year}`;
}

/**
 * Exporta transacciones a CSV
 */
function exportTransactionsToCSV() {
  const transactions = getAllTransactions();
  
  let csv = 'Date,Type,Category,Amount,Details,Balance,Effective Date\n';
  
  transactions.forEach(t => {
    csv += `${t.date},${t.type},${t.category},${t.amount},"${t.details}",${t.balance},${t.effectiveDate}\n`;
  });
  
  return csv;
}

/**
 * Importa transacciones desde CSV
 */
function importTransactionsFromCSV(csvContent) {
  const lines = csvContent.split('\n');
  const headers = lines[0].split(',');
  
  let imported = 0;
  let errors = [];
  
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    
    const values = lines[i].split(',');
    
    try {
      addTransaction(
        values[0], // date
        values[1], // type
        values[2], // category
        parseFloat(values[3]), // amount
        values[4].replace(/"/g, '') // details (remove quotes)
      );
      imported++;
    } catch (error) {
      errors.push(`Line ${i + 1}: ${error.toString()}`);
    }
  }
  
  return {
    success: true,
    imported: imported,
    errors: errors
  };
}

/**
 * Obtiene resumen de transacciones por categoría
 */
function getTransactionSummaryByCategory(type) {
  const transactions = getAllTransactions();
  
  const filtered = transactions.filter(t => t.type === type);
  
  const summary = {};
  
  filtered.forEach(t => {
    if (!summary[t.category]) {
      summary[t.category] = {
        category: t.category,
        count: 0,
        total: 0
      };
    }
    
    summary[t.category].count++;
    summary[t.category].total += t.amount;
  });
  
  return Object.values(summary).sort((a, b) => b.total - a.total);
}

/**
 * Sincroniza transacciones con Budget Planning
 */
function syncTransactionsToBudgetPlanning() {
  const transactions = getAllTransactions();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const budgetSheet = ss.getSheetByName(SHEET_NAMES.BUDGET_PLANNING);
  
  if (!budgetSheet) {
    return { success: false, error: 'Budget Planning sheet not found' };
  }
  
  // Agrupar transacciones por mes y categoría
  const grouped = {};
  
  transactions.forEach(t => {
    const date = new Date(t.date);
    const month = date.getMonth(); // 0-11
    const year = date.getFullYear();
    
    const key = `${year}-${month}-${t.category}`;
    
    if (!grouped[key]) {
      grouped[key] = {
        year: year,
        month: month,
        category: t.category,
        type: t.type,
        total: 0
      };
    }
    
    grouped[key].total += t.amount;
  });
  
  // Actualizar Budget Planning con los totales
  let updated = 0;
  
  Object.values(grouped).forEach(group => {
    // Encontrar la fila de la categoría
    const section = findSection(budgetSheet, group.type);
    if (!section) return;
    
    const sectionData = getSectionData(budgetSheet, group.type);
    const categoryIndex = sectionData.findIndex(row => row[0] === group.category);
    
    if (categoryIndex >= 0) {
      const row = section.startRow + 1 + categoryIndex;
      const col = group.month + 2; // Columna B = 2 (Enero)
      
      budgetSheet.getRange(row, col).setValue(group.total);
      updated++;
    }
  });
  
  return {
    success: true,
    updated: updated,
    message: `${updated} values synchronized to Budget Planning`
  };
}


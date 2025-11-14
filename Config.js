/**
 * CONFIGURACIÓN DEL PRESUPUESTO
 * Este archivo contiene las configuraciones y constantes para el planificador de presupuesto
 */

// Nombre de las hojas
const SHEET_NAMES = {
  BUDGET_PLANNING: 'Budget Planning',
  CATEGORIES: 'Categories',
  CHARTS: 'Charts Dashboard',
  SETTINGS: 'Settings'
};

// Categorías predefinidas
const DEFAULT_CATEGORIES = {
  INCOME: [
    'Employment (Net)',
    'Dividends',
    'Bonuses',
    'Freelance',
    'Investments'
  ],
  EXPENSES: [
    'Housing',
    'Utilities',
    'Groceries',
    'Dog\'s Food',
    'Breakfast, Lunch, Dinner Out',
    'General',
    'Wedding',
    'Clothing',
    'Car',
    'Motorcycle',
    'Loans & Credit Cards Payment',
    'ATM withdrawal',
    'Entertainment',
    'Healthcare',
    'Insurance',
    'Education',
    'Travel'
  ],
  SAVINGS: [
    'Emergency Found',
    'Stock Portfolio',
    'Retirement Fund',
    'Real Estate',
    'Crypto'
  ]
};

// Colores para las secciones
const SECTION_COLORS = {
  INCOME: '#93c47d',      // Verde
  EXPENSES: '#ea9999',    // Rosa
  SAVINGS: '#6fa8dc',     // Azul
  HEADER: '#2c3e50',      // Azul oscuro
  TOTAL: '#f1c232'        // Amarillo
};

// Estructura de columnas
const COLUMNS = {
  CATEGORY: 1,           // A
  JAN: 2,               // B
  FEB: 3,               // C
  MAR: 4,               // D
  APR: 5,               // E
  MAY: 6,               // F
  JUN: 7,               // G
  JUL: 8,               // H
  AUG: 9,               // I
  SEP: 10,              // J
  OCT: 11,              // K
  NOV: 12,              // L
  DEC: 13,              // M
  TOTAL_2024: 14,       // N
  TOTAL_2025: 15,       // O
  TOTAL_2026: 16        // P
};

// Meses del año
const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

// Años disponibles
const YEARS = [2024, 2025, 2026, 2027, 2028, 2029, 2030];

// Configuración de formato de moneda
const CURRENCY_FORMAT = '$#,##0.000';
const CURRENCY_FORMAT_NO_DECIMALS = '$#,##0';


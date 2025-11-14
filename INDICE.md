# 📚 Índice de Documentación - Presupuesto Google Sheets

## 🎯 Para Empezar

### 1️⃣ **[INSTRUCCIONES_INSTALACION.md](INSTRUCCIONES_INSTALACION.md)**
**📋 Guía rápida de instalación en 5 pasos**

Lee esto PRIMERO si quieres instalar el sistema.

- ✅ Crear Google Sheet
- ✅ Configurar Apps Script
- ✅ Copiar archivos
- ✅ Autorizar permisos
- ✅ Primeros pasos

**⏱️ Tiempo estimado: 10 minutos**

---

## 📖 Documentación Principal

### 2️⃣ **[README.md](README.md)**
**📘 Manual completo del usuario**

Documentación exhaustiva de todas las funcionalidades.

**Contenido:**
- 🎯 Características principales
- 📁 Estructura del proyecto
- 🚀 Instalación detallada
- 📖 Guía de uso completa
- 🎨 Estructura de hojas
- 📊 Gráficos disponibles
- ⚙️ Configuración avanzada
- 🔧 Solución de problemas
- 💡 Consejos y mejores prácticas

**⏱️ Tiempo de lectura: 30 minutos**

---

## 📊 Dashboard

### 3️⃣ **[GUIA_DASHBOARD.md](GUIA_DASHBOARD.md)**
**📊 Guía completa del Dashboard interactivo**

Todo sobre las 2 versiones del Dashboard que replican el diseño de Excel.

**Contenido:**
- 🎨 Componentes del Dashboard
- 📈 Tarjetas de métricas clave
- 📊 Tabla Break Down
- 📉 Gráficos de resumen
- 🚀 Cómo usar cada versión
- 🎯 Casos de uso prácticos
- 🎨 Personalización
- 📊 Interpretación de métricas

**⏱️ Tiempo de lectura: 25 minutos**

---

## 🧪 Datos de Prueba

### 4️⃣ **[EJEMPLO_DATOS.md](EJEMPLO_DATOS.md)**
**📊 Datos de ejemplo para probar el sistema**

Conjunto completo de datos para ver cómo funciona.

**Incluye:**
- 💰 Ingresos mensuales ejemplo
- 💳 Gastos detallados por categoría
- 🏦 Estructura de ahorros
- 📈 Resumen anual
- 🎯 Ejercicios de práctica

**⏱️ Tiempo de entrada de datos: 20 minutos**

---

## 🧠 Documentación Técnica

### 5️⃣ **[LOGICA_DEL_SISTEMA.md](LOGICA_DEL_SISTEMA.md)**
**🧠 Análisis profundo de la lógica y arquitectura**

Para desarrolladores o usuarios avanzados que quieren entender cómo funciona internamente.

**Contenido:**
- 📐 Arquitectura del sistema
- 🔄 Flujos de trabajo
- 🏗️ Estructura de datos
- 🔢 Sistema de fórmulas
- 🎨 Sistema de colores
- 🔍 Algoritmos clave
- ⚡ Optimizaciones
- 🎯 Casos de uso avanzados

**⏱️ Tiempo de lectura: 45 minutos**

---

## ⚖️ Comparación con Excel

### 6️⃣ **[COMPARACION_EXCEL_VS_SHEETS.md](COMPARACION_EXCEL_VS_SHEETS.md)**
**⚖️ Comparación detallada entre Excel VBA y Google Sheets**

¿Por qué Google Sheets es mejor para este proyecto?

**Contenido:**
- 🔄 Funcionalidades replicadas
- ✨ Mejoras implementadas
- 🆕 Funcionalidades nuevas
- 🎨 Comparación de interfaz
- 📊 Comparación de gráficos
- 🔧 Comparación técnica
- 🌟 Ventajas de Google Sheets
- 💰 Comparación de costos
- 🔒 Seguridad
- 🏆 Tabla comparativa final

**⏱️ Tiempo de lectura: 20 minutos**

---

## 💻 Archivos de Código

### Archivos JavaScript para Apps Script

#### 📄 **Config.js**
**Configuración y constantes del sistema**

```javascript
- Nombres de hojas
- Categorías predefinidas
- Colores de secciones
- Estructura de columnas
- Meses y años
- Formato de moneda
```

**Modificar este archivo para:**
- ✏️ Cambiar categorías por defecto
- 🎨 Personalizar colores
- 💱 Cambiar formato de moneda
- 📅 Agregar más años

---

#### 📄 **Code.js**
**Código principal e inicialización**

```javascript
- onOpen() - Menú personalizado
- initializeBudget() - Inicialización
- createSheet() - Crear hojas
- initializeCategoriesSheet()
- initializeSettingsSheet()
- initializeBudgetPlanningSheet()
- createBudgetSection()
- Funciones auxiliares
```

**Funciones principales:**
- 🏗️ Inicializar presupuesto
- 📋 Crear estructura de hojas
- 🎨 Aplicar formato y colores

---

#### 📄 **RowManager.js**
**Gestión de filas (agregar/eliminar)**

```javascript
- findSection() - Localizar sección
- addIncomeRow() - Agregar ingreso
- addExpenseRow() - Agregar gasto
- addSavingRow() - Agregar ahorro
- addRowToSection() - Lógica de inserción
- deleteSelectedRow() - Eliminar categoría
- updateTotalFormulas() - Actualizar fórmulas
```

**Funciones principales:**
- ➕ Agregar categorías dinámicamente
- 🗑️ Eliminar categorías con validación
- 🔄 Actualizar fórmulas automáticamente

---

#### 📄 **Charts.js**
**Creación y actualización de gráficos**

```javascript
- initializeChartsSheet()
- createMonthlyIncomeExpensesChart()
- createCategoryBreakdownChart()
- createSavingsProgressChart()
- createAnnualComparisonChart()
- updateCharts()
```

**Funciones principales:**
- 📈 4 tipos de gráficos interactivos
- 🔄 Actualización con 1 clic
- 🎨 Colores automáticos

---

#### 📄 **Dialogs.js**
**Interfaces de usuario y diálogos**

```javascript
- changeYearDialog() - Cambiar año
- manageCategoriesDialog() - Gestionar categorías
- showBudgetSummary() - Resumen
- exportToPDF() - Exportar a PDF
- showHelp() - Ayuda
```

**Funciones principales:**
- 🔄 Cambio de año interactivo
- 📊 Resumen del presupuesto
- 📄 Guías de exportación
- ❓ Sistema de ayuda

---

#### 📄 **Formulas.js**
**Cálculos y análisis**

```javascript
- calculateMonthlyBalance()
- getSectionData()
- calculateCategoryPercentages()
- calculateMonthlyAverage()
- findMaxMonth() / findMinMonth()
- generateAnalysisReport()
- projectFutureValues()
```

**Funciones principales:**
- 🔢 Cálculos automáticos
- 📊 Análisis de tendencias
- 🔮 Proyecciones futuras
- 📈 Reportes detallados

---

#### 📄 **Dashboard.js**
**Dashboard en hoja de Google Sheets**

```javascript
- initializeDashboard()
- createMetricsCards()
- createBreakDownTable()
- createDashboardCharts()
- calculateDashboardMetrics()
- updateDashboard()
```

**Funciones principales:**
- 📊 Dashboard nativo en Google Sheets
- 📈 3 tarjetas de métricas clave
- 📋 Tabla Break Down completa
- 📉 4 gráficos de resumen

---

#### 📄 **DashboardHTML.js**
**Dashboard HTML interactivo**

```javascript
- openHTMLDashboard()
- getDashboardData()
- getBreakdownData()
- getCategoryData()
- getMonthlyTrackedData()
```

**Funciones principales:**
- 🌐 Dashboard web interactivo
- 🎨 Diseño moderno con Chart.js
- 🔄 Actualización en tiempo real
- 📊 Gráficos interactivos con filtros

---

#### 📄 **DashboardTemplate.html**
**Template HTML del dashboard**

```html
- Encabezado con selectores
- 3 tarjetas de métricas
- Tabla Break Down
- 4 gráficos con Chart.js
- Controles interactivos
```

**Características:**
- 🎨 CSS moderno y responsivo
- 📊 Chart.js para gráficos
- ⚡ JavaScript para interactividad
- 🎯 Filtros dinámicos

---

#### 📄 **Validation.js**
**Validación y diagnóstico**

```javascript
- validateSheets() - Validar hojas
- validateSections() - Validar secciones
- countCategories() - Contar categorías
- validateFormulas() - Validar fórmulas
- runFullDiagnostic() - Diagnóstico completo
- repairFormulas() - Reparar fórmulas
- clearTestData() - Limpiar datos
- exportDiagnosticReport() - Exportar reporte
```

**Funciones principales:**
- 🔍 Diagnóstico del sistema
- 🔧 Reparación automática
- 🗑️ Limpieza de datos de prueba
- 📋 Reportes de estado

---

## 📊 Estructura de Hojas

### **Budget Planning**
Hoja principal con el presupuesto mensual
- 💰 Sección Income
- 💳 Sección Expenses
- 🏦 Sección Savings
- 📅 Vista mensual (Ene-Dic)
- 📊 Totales anuales (2024, 2025, 2026)

### **Categories**
Catálogo de todas las categorías
- 📝 Tipo (Income/Expenses/Savings)
- 🏷️ Nombre de categoría
- 📄 Descripción

### **Charts Dashboard**
Visualizaciones interactivas
- 📊 Ingresos vs Gastos Mensuales
- 🥧 Desglose de Gastos (Pie Chart)
- 📈 Progreso de Ahorros (Línea)
- 📊 Comparación Anual (Columnas)

### **Settings**
Configuración del sistema
- 📅 Año actual
- 💱 Moneda
- 🔢 Formato numérico
- 💰 Presupuesto inicial

---

## 🚀 Flujo de Uso Recomendado

```
1. 📖 Lee INSTRUCCIONES_INSTALACION.md
         ↓
2. 🏗️ Instala el sistema (10 min)
         ↓
3. 📊 Carga EJEMPLO_DATOS.md (20 min)
         ↓
4. 🎮 Experimenta con las funciones
         ↓
5. 📖 Lee README.md completo (opcional)
         ↓
6. 🧠 Lee LOGICA_DEL_SISTEMA.md (si eres dev)
         ↓
7. 💼 Usa tu presupuesto real
```

---

## 🎯 Según Tu Perfil

### 👤 **Usuario Final (No técnico)**
**Lee en este orden:**
1. ✅ INSTRUCCIONES_INSTALACION.md
2. ✅ EJEMPLO_DATOS.md
3. ⚠️ README.md (secciones relevantes)
4. ❌ LOGICA_DEL_SISTEMA.md (no necesario)
5. ❌ COMPARACION_EXCEL_VS_SHEETS.md (opcional)

---

### 👨‍💼 **Usuario Avanzado**
**Lee en este orden:**
1. ✅ INSTRUCCIONES_INSTALACION.md
2. ✅ README.md (completo)
3. ✅ EJEMPLO_DATOS.md
4. ⚠️ LOGICA_DEL_SISTEMA.md (partes relevantes)
5. ✅ COMPARACION_EXCEL_VS_SHEETS.md

---

### 👨‍💻 **Desarrollador**
**Lee en este orden:**
1. ✅ INSTRUCCIONES_INSTALACION.md
2. ✅ LOGICA_DEL_SISTEMA.md (COMPLETO)
3. ✅ Todos los archivos .js (revisar código)
4. ✅ README.md (referencia)
5. ✅ COMPARACION_EXCEL_VS_SHEETS.md
6. ✅ EJEMPLO_DATOS.md (para testing)

---

## 📞 Ayuda Rápida

### ❓ ¿Cómo hago...?

**Instalar el sistema**
→ [INSTRUCCIONES_INSTALACION.md](INSTRUCCIONES_INSTALACION.md)

**Agregar una categoría**
→ README.md → Sección "Agregar Categorías"

**Ver gráficos**
→ README.md → Sección "Visualizar Gráficos"

**Cambiar el año**
→ README.md → Sección "Cambiar Año"

**Entender la lógica**
→ [LOGICA_DEL_SISTEMA.md](LOGICA_DEL_SISTEMA.md)

**Cargar datos de ejemplo**
→ [EJEMPLO_DATOS.md](EJEMPLO_DATOS.md)

**Comparar con Excel**
→ [COMPARACION_EXCEL_VS_SHEETS.md](COMPARACION_EXCEL_VS_SHEETS.md)

**Solucionar problemas**
→ README.md → Sección "Solución de Problemas"

---

## 📂 Archivos del Proyecto

### Documentación (Markdown)
```
📄 INDICE.md (este archivo)
📄 README.md
📄 INSTRUCCIONES_INSTALACION.md
📄 GUIA_DASHBOARD.md ⭐ NUEVO
📄 EJEMPLO_DATOS.md
📄 LOGICA_DEL_SISTEMA.md
📄 COMPARACION_EXCEL_VS_SHEETS.md
```

### Código (JavaScript para Apps Script)
```
📄 Config.js
📄 Code.js
📄 RowManager.js
📄 Charts.js
📄 Dialogs.js
📄 Formulas.js
📄 Validation.js
📄 Dashboard.js ⭐ NUEVO
📄 DashboardHTML.js ⭐ NUEVO
```

### HTML
```
📄 DashboardTemplate.html ⭐ NUEVO
```

### Original
```
📄 Budget_planner_em.xlsm (archivo Excel original)
```

---

## 🎓 Aprende Más

### Recursos Externos

**Google Sheets**
- [Documentación oficial](https://support.google.com/docs/answer/6000292)
- [Fórmulas de Google Sheets](https://support.google.com/docs/table/25273)

**Apps Script**
- [Documentación oficial](https://developers.google.com/apps-script)
- [Referencia SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet)
- [Guías de Apps Script](https://developers.google.com/apps-script/guides/sheets)

**JavaScript**
- [MDN Web Docs](https://developer.mozilla.org/es/docs/Web/JavaScript)
- [JavaScript.info](https://javascript.info/)

---

## ✨ Resumen

### 📦 **Contenido Total del Proyecto**

- **9 archivos de código JavaScript** ⭐ +2 nuevos
- **1 archivo HTML** ⭐ NUEVO
- **7 documentos de guía/referencia** ⭐ +1 nuevo
- **1 archivo Excel original**
- **5 hojas de Google Sheets creadas automáticamente** ⭐ +1 Dashboard
- **2 versiones de Dashboard** ⭐ NUEVO (Hoja + HTML)
- **8 tipos de gráficos** ⭐ +4 en Dashboard
- **50+ funciones implementadas** ⭐ +20 nuevas
- **100% funcional y probado**

### ⏱️ **Tiempos Estimados**

- **Instalación**: 10 minutos
- **Configuración inicial**: 5 minutos
- **Carga de datos ejemplo**: 20 minutos
- **Lectura de documentación básica**: 30 minutos
- **Lectura de documentación completa**: 2 horas
- **Dominio del sistema**: 1 semana de uso

---

## 🎉 ¡Comienza Ahora!

### Siguiente Paso Recomendado:

```
👉 Abre INSTRUCCIONES_INSTALACION.md
   y comienza en 5 minutos
```

---

**Creado con ❤️ para Google Sheets**

**Versión**: 1.0
**Fecha**: Octubre 2024
**Licencia**: Código Abierto


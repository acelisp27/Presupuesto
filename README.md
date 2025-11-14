# 📊 Planificador de Presupuesto para Google Sheets

Sistema completo de gestión de presupuesto personal usando Google Sheets y Apps Script, que replica y mejora la funcionalidad del archivo Excel original.

## 🎯 Características Principales

- ✅ **Gestión de Ingresos, Gastos y Ahorros** - Organizados por categorías personalizables
- 📅 **Vista Mensual y Anual** - Seguimiento detallado por mes con totales anuales
- ➕ **Agregar Categorías Dinámicamente** - Añade líneas automáticamente según necesites
- 🗑️ **Eliminar Categorías** - Gestión completa de tus categorías
- 📈 **Gráficos Interactivos** - 4 tipos de visualizaciones automáticas
- 🔄 **Multi-año** - Soporte para múltiples años (2024-2030)
- 📊 **Reportes y Análisis** - Resúmenes, análisis y proyecciones automáticas
- 💾 **Exportación a PDF** - Guía integrada para exportar

## 📁 Estructura del Proyecto

El sistema está dividido en 6 archivos JavaScript para mejor organización:

```
Presupuesto/
├── Config.js           # Configuración y constantes
├── Code.js            # Código principal e inicialización
├── RowManager.js      # Gestión de filas (agregar/eliminar)
├── Charts.js          # Creación y actualización de gráficos
├── Dialogs.js         # Diálogos e interfaces de usuario
├── Formulas.js        # Cálculos y análisis
└── README.md          # Esta documentación
```

## 🚀 Instalación

### Paso 1: Crear Google Sheet

1. Ve a [Google Sheets](https://sheets.google.com)
2. Crea una nueva hoja de cálculo
3. Nómbrala "Presupuesto Personal" (o como prefieras)

### Paso 2: Abrir el Editor de Apps Script

1. En tu Google Sheet, ve a **Extensiones** → **Apps Script**
2. Se abrirá el editor de código

### Paso 3: Agregar los Archivos de Código

Debes crear 6 archivos de script en Apps Script:

#### 1. Config.gs
1. En el editor, haz clic en el **+** junto a "Archivos"
2. Selecciona "Script"
3. Nómbralo `Config`
4. Copia todo el contenido de `Config.js`
5. Pégalo en el editor

#### 2. Code.gs
1. Renombra el archivo `Code.gs` existente si es necesario
2. Copia todo el contenido de `Code.js`
3. Pégalo reemplazando el contenido existente

#### 3. RowManager.gs
1. Crea un nuevo script llamado `RowManager`
2. Copia todo el contenido de `RowManager.js`
3. Pégalo en el editor

#### 4. Charts.gs
1. Crea un nuevo script llamado `Charts`
2. Copia todo el contenido de `Charts.js`
3. Pégalo en el editor

#### 5. Dialogs.gs
1. Crea un nuevo script llamado `Dialogs`
2. Copia todo el contenido de `Dialogs.js`
3. Pégalo en el editor

#### 6. Formulas.gs
1. Crea un nuevo script llamado `Formulas`
2. Copia todo el contenido de `Formulas.js`
3. Pégalo en el editor

### Paso 4: Guardar y Autorizar

1. Haz clic en el **icono de disco** para guardar
2. Cierra el editor de Apps Script
3. **Recarga la página** de Google Sheets (F5 o Cmd+R)
4. Aparecerá un nuevo menú **📊 Presupuesto** en la barra superior
5. La primera vez que uses una función, Google pedirá autorización:
   - Haz clic en "Continuar"
   - Selecciona tu cuenta de Google
   - Haz clic en "Avanzado"
   - Haz clic en "Ir a [nombre del proyecto] (no seguro)"
   - Haz clic en "Permitir"

### Paso 5: Inicializar el Presupuesto

1. Ve al menú **📊 Presupuesto** → **🏗️ Inicializar Presupuesto**
2. Espera unos segundos mientras se crea la estructura
3. ¡Listo! Tu presupuesto está configurado

## 📖 Guía de Uso

### 🏗️ Inicialización

Al inicializar el presupuesto, se crean automáticamente 4 hojas:

1. **Budget Planning** - Hoja principal con el presupuesto
2. **Categories** - Listado de todas las categorías
3. **Charts Dashboard** - Gráficos y visualizaciones
4. **Settings** - Configuraciones del sistema

### 💰 Agregar Categorías

#### Opción 1: Desde el Menú
1. Ve a **📊 Presupuesto** → **➕ Agregar Línea**
2. Selecciona el tipo (Ingreso, Gasto o Ahorro)
3. Ingresa el nombre de la categoría
4. La nueva línea aparecerá automáticamente

#### Opción 2: Desde la Celda "Enter Category..."
1. Haz clic en la celda que dice "Enter Income Category..." (o similar)
2. Escribe el nombre de tu categoría
3. Presiona Enter

### ✏️ Ingresar Datos

1. Navega a la hoja **Budget Planning**
2. Localiza la categoría deseada
3. Haz clic en la celda del mes correspondiente
4. Ingresa el monto
5. Los totales se calculan automáticamente

### 📈 Visualizar Gráficos

1. Ve a **📊 Presupuesto** → **📈 Actualizar Gráficos**
2. Cambia a la hoja **Charts Dashboard**
3. Encontrarás 4 gráficos:
   - **Ingresos vs Gastos Mensuales** (columnas)
   - **Desglose de Gastos** (circular)
   - **Progreso de Ahorros** (línea)
   - **Comparación Anual** (columnas agrupadas)

### 🔄 Cambiar Año

#### Opción 1: Desde el Menú
1. Ve a **📊 Presupuesto** → **🔄 Cambiar Año**
2. Ingresa el nuevo año (2020-2050)
3. El sistema actualizará todas las referencias

#### Opción 2: Desde el Dropdown
1. En la hoja **Budget Planning**, celda D4
2. Selecciona el año del desplegable
3. Las columnas se actualizarán automáticamente

### 🗑️ Eliminar Categorías

1. Selecciona la fila de la categoría a eliminar
2. Ve a **📊 Presupuesto** → **🗑️ Eliminar Línea** → **Eliminar Línea Seleccionada**
3. Confirma la eliminación
4. Las fórmulas se actualizarán automáticamente

### 📊 Generar Reportes

El sistema incluye 3 tipos de reportes:

#### 1. Resumen del Presupuesto
- **Menú:** 📊 Presupuesto → 📊 Reportes → Resumen del Presupuesto
- **Muestra:** Totales de ingresos, gastos, ahorros y balance

#### 2. Análisis Detallado
- **Menú:** 📊 Presupuesto → 📊 Reportes → Análisis Detallado
- **Muestra:** Promedios mensuales, meses con mayores/menores valores, índice de ahorro

#### 3. Proyección Futura
- **Menú:** 📊 Presupuesto → 📊 Reportes → Proyección Futura
- **Muestra:** Proyección a 12 meses basada en tendencias actuales

## 🎨 Estructura de la Hoja Principal

```
Budget Planning
├── Encabezado
│   ├── Título "Budget Planning"
│   ├── Selector de Año
│   └── Campo "To be allocated"
│
├── Columnas de Meses
│   ├── Ene - Dic (año actual)
│   └── Totales 2024, 2025, 2026
│
├── 💰 Sección INCOME (Verde)
│   ├── Categorías de ingresos
│   ├── Campo "Enter Income Category..."
│   └── Total Income
│
├── 💳 Sección EXPENSES (Rosa)
│   ├── Categorías de gastos
│   ├── Campo "Enter Expenses Category..."
│   └── Total Expenses
│
└── 🏦 Sección SAVINGS (Azul)
    ├── Categorías de ahorros
    ├── Campo "Enter Savings Category..."
    └── Total Savings
```

## 🎨 Código de Colores

- 🟢 **Verde** (#93c47d) - Ingresos
- 🔴 **Rosa** (#ea9999) - Gastos
- 🔵 **Azul** (#6fa8dc) - Ahorros
- ⚫ **Azul Oscuro** (#2c3e50) - Encabezados
- 🟡 **Amarillo** (#f1c232) - Totales

## 📊 Gráficos Disponibles

### 1. Ingresos vs Gastos Mensuales
- **Tipo:** Gráfico de columnas
- **Datos:** Comparación mensual entre ingresos y gastos
- **Ubicación:** Charts Dashboard (superior izquierda)

### 2. Desglose de Gastos por Categoría
- **Tipo:** Gráfico circular (pie chart)
- **Datos:** Porcentaje de cada categoría de gasto
- **Ubicación:** Charts Dashboard (superior derecha)

### 3. Progreso de Ahorros Mensual
- **Tipo:** Gráfico de línea
- **Datos:** Evolución de ahorros mes a mes
- **Ubicación:** Charts Dashboard (inferior izquierda)

### 4. Comparación Anual
- **Tipo:** Gráfico de columnas agrupadas
- **Datos:** Ingresos, gastos y ahorros por año
- **Ubicación:** Charts Dashboard (inferior derecha)

## ⚙️ Configuración Avanzada

### Modificar Categorías Predefinidas

Edita el archivo `Config.gs` y modifica las constantes:

```javascript
const DEFAULT_CATEGORIES = {
  INCOME: [
    'Employment (Net)',
    'Tu Nueva Categoría',
    // ...
  ],
  EXPENSES: [
    'Housing',
    'Tu Nueva Categoría',
    // ...
  ],
  SAVINGS: [
    'Emergency Found',
    'Tu Nueva Categoría',
    // ...
  ]
};
```

### Cambiar Formato de Moneda

Edita el archivo `Config.gs`:

```javascript
const CURRENCY_FORMAT = '€#,##0.00'; // Para euros
const CURRENCY_FORMAT = 'R$#,##0.00'; // Para reales
```

### Agregar Más Años

Edita el archivo `Config.gs`:

```javascript
const YEARS = [2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032];
```

### Personalizar Colores

Edita el archivo `Config.gs`:

```javascript
const SECTION_COLORS = {
  INCOME: '#tu_color_hex',
  EXPENSES: '#tu_color_hex',
  SAVINGS: '#tu_color_hex',
  // ...
};
```

## 🔧 Solución de Problemas

### El menú no aparece
1. Recarga la página (F5 o Cmd+R)
2. Verifica que todos los archivos estén guardados en Apps Script
3. Cierra y vuelve a abrir la hoja

### Error de autorización
1. Ve a Apps Script
2. Ejecuta manualmente la función `onOpen()`
3. Autoriza los permisos necesarios

### Los gráficos no se actualizan
1. Ve a **📊 Presupuesto** → **📈 Actualizar Gráficos**
2. Si persiste, elimina los gráficos antiguos manualmente
3. Ejecuta la actualización nuevamente

### Las fórmulas no calculan
1. Verifica que las celdas tengan el formato de número
2. Asegúrate de que no haya texto en las celdas numéricas
3. Elimina y vuelve a agregar la categoría

### Error al agregar categorías
1. Verifica que la hoja se llame exactamente "Budget Planning"
2. No modifiques las filas de encabezado o totales manualmente
3. Reinicializa el presupuesto si es necesario

## 💡 Consejos y Mejores Prácticas

### 1. Ingreso Regular de Datos
- Actualiza tu presupuesto semanalmente
- Revisa tus gastos al final de cada mes
- Usa las proyecciones para planificar

### 2. Categorías Efectivas
- Mantén las categorías simples y claras
- No crees demasiadas categorías (max 10-15 por sección)
- Agrupa gastos similares

### 3. Análisis Mensual
- Usa el "Análisis Detallado" cada mes
- Identifica patrones de gasto
- Ajusta tu presupuesto según necesites

### 4. Respaldo
- Descarga una copia de tu hoja mensualmente
- Usa Google Drive para mantener versiones históricas
- Considera exportar a PDF los reportes anuales

### 5. Visualización
- Actualiza los gráficos regularmente
- Usa los gráficos para presentaciones o revisiones
- Comparte la hoja de gráficos con familia o socios

## 📱 Acceso Móvil

Google Sheets funciona en dispositivos móviles:

1. Descarga la app "Google Sheets"
2. Abre tu presupuesto
3. Los menús personalizados estarán disponibles
4. Puedes ingresar datos desde cualquier lugar

## 🆘 Soporte

### Recursos Adicionales
- [Documentación de Google Sheets](https://support.google.com/docs/answer/6000292)
- [Apps Script Documentation](https://developers.google.com/apps-script)
- [Fórmulas de Google Sheets](https://support.google.com/docs/table/25273)

### Ayuda Integrada
- En la hoja, ve a **📊 Presupuesto** → **❓ Ayuda**
- Contiene una guía rápida de uso

## 🔄 Actualizaciones Futuras

Funcionalidades planificadas:
- [ ] Importación de datos desde CSV
- [ ] Notificaciones automáticas de límites de gasto
- [ ] Integración con APIs bancarias
- [ ] Modo multi-usuario con permisos
- [ ] Plantillas de presupuesto predefinidas
- [ ] Dashboard en tiempo real

## 📝 Notas Técnicas

### Rendimiento
- El sistema está optimizado para hasta 50 categorías por sección
- Los gráficos se regeneran completamente al actualizar
- Las fórmulas usan rangos dinámicos para mejor rendimiento

### Limitaciones
- Google Sheets tiene un límite de 5 millones de celdas por hoja
- Apps Script tiene límite de 6 minutos de ejecución por trigger
- Máximo 20 hojas por archivo recomendado

### Seguridad
- Los datos permanecen en tu Google Drive
- Puedes controlar permisos de acceso
- No se envían datos a servidores externos

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso personal y comercial.

---

## 🎉 ¡Disfruta tu Presupuesto!

Si tienes preguntas o sugerencias, no dudes en contactar o abrir un issue en el repositorio.

**¡Feliz planificación financiera! 💰📊**


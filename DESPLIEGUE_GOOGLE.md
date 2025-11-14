# 🚀 Guía Completa de Despliegue en Google Sheets y Apps Script

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener:
- ✅ Una cuenta de Google activa
- ✅ Acceso a Google Sheets y Google Drive
- ✅ Todos los archivos del proyecto descargados

---

## 📦 Archivos del Proyecto

Tu proyecto incluye los siguientes archivos que debes desplegar:

### Archivos JavaScript (.js)
1. `Config.js` - Configuración y constantes del sistema
2. `Code.js` - Código principal e inicialización
3. `RowManager.js` - Gestión de filas (agregar/eliminar)
4. `Charts.js` - Creación y actualización de gráficos
5. `Dialogs.js` - Diálogos e interfaces de usuario
6. `Formulas.js` - Cálculos y análisis
7. `Validation.js` - Validaciones
8. `Tracking.js` - Sistema de tracking de transacciones
9. `BudgetApp.js` - Aplicación web principal
10. `Dashboard.js` - Dashboard y métricas
11. `DashboardHTML.js` - Generación de HTML del dashboard

### Archivos HTML (.html)
1. `BudgetApp.html` - Interfaz web completa
2. `DashboardTemplate.html` - Template del dashboard

---

## 🔧 PASO 1: Crear Google Sheet

### 1.1 Crear Nueva Hoja

1. Abre tu navegador y ve a [https://sheets.google.com](https://sheets.google.com)
2. Haz clic en el botón **"+ Blank"** o **"En blanco"** para crear una nueva hoja
3. Dale un nombre descriptivo a tu hoja:
   - Haz clic en "Untitled spreadsheet" en la esquina superior izquierda
   - Escribe: **"Mi Presupuesto Personal"** (o el nombre que prefieras)
   - Presiona Enter

### 1.2 Guardar Ubicación

📌 **Importante:** Recuerda la ubicación de tu hoja en Google Drive para acceder fácilmente después.

---

## 💻 PASO 2: Abrir el Editor de Apps Script

### 2.1 Acceder al Editor

1. En tu Google Sheet, ve al menú superior
2. Haz clic en **"Extensiones"** (o "Extensions")
3. Selecciona **"Apps Script"**
4. Se abrirá una nueva ventana con el editor de código

### 2.2 Interfaz del Editor

Verás:
- **Panel izquierdo:** Lista de archivos del proyecto
- **Panel central:** Editor de código
- **Panel superior:** Barra de herramientas con botón Guardar (💾)

---

## 📝 PASO 3: Copiar Archivos JavaScript

Debes crear **11 archivos de script** en Apps Script. Sigue estos pasos para cada uno:

### 3.1 Config.gs (PRIMERO - MUY IMPORTANTE)

Este archivo contiene todas las configuraciones del sistema.

```
1. En el editor Apps Script, haz clic en el "+" junto a "Archivos"
2. Selecciona "Script"
3. Nómbralo exactamente: Config
4. Abre el archivo Config.js de tu proyecto
5. Copia TODO el contenido
6. Pégalo en el editor de Config.gs
7. Haz clic en el icono de disco (💾) para guardar
```

### 3.2 Code.gs (SEGUNDO)

Este es el archivo principal del sistema.

```
1. Ya existe un archivo llamado "Code.gs" en el proyecto
2. Haz clic sobre él
3. BORRA todo el contenido que tenga por defecto
4. Abre el archivo Code.js de tu proyecto
5. Copia TODO el contenido
6. Pégalo en el editor de Code.gs
7. Haz clic en el icono de disco (💾) para guardar
```

### 3.3 RowManager.gs

```
1. Haz clic en el "+" junto a "Archivos"
2. Selecciona "Script"
3. Nómbralo: RowManager
4. Abre el archivo RowManager.js
5. Copia TODO el contenido
6. Pégalo en el editor
7. Guarda (💾)
```

### 3.4 Charts.gs

```
1. Haz clic en el "+" junto a "Archivos"
2. Selecciona "Script"
3. Nómbralo: Charts
4. Abre el archivo Charts.js
5. Copia TODO el contenido
6. Pégalo en el editor
7. Guarda (💾)
```

### 3.5 Dialogs.gs

```
1. Haz clic en el "+" junto a "Archivos"
2. Selecciona "Script"
3. Nómbralo: Dialogs
4. Abre el archivo Dialogs.js
5. Copia TODO el contenido
6. Pégalo en el editor
7. Guarda (💾)
```

### 3.6 Formulas.gs

```
1. Haz clic en el "+" junto a "Archivos"
2. Selecciona "Script"
3. Nómbralo: Formulas
4. Abre el archivo Formulas.js
5. Copia TODO el contenido
6. Pégalo en el editor
7. Guarda (💾)
```

### 3.7 Validation.gs

```
1. Haz clic en el "+" junto a "Archivos"
2. Selecciona "Script"
3. Nómbralo: Validation
4. Abre el archivo Validation.js
5. Copia TODO el contenido
6. Pégalo en el editor
7. Guarda (💾)
```

### 3.8 Tracking.gs

```
1. Haz clic en el "+" junto a "Archivos"
2. Selecciona "Script"
3. Nómbralo: Tracking
4. Abre el archivo Tracking.js
5. Copia TODO el contenido
6. Pégalo en el editor
7. Guarda (💾)
```

### 3.9 BudgetApp.gs

```
1. Haz clic en el "+" junto a "Archivos"
2. Selecciona "Script"
3. Nómbralo: BudgetApp
4. Abre el archivo BudgetApp.js
5. Copia TODO el contenido
6. Pégalo en el editor
7. Guarda (💾)
```

### 3.10 Dashboard.gs

```
1. Haz clic en el "+" junto a "Archivos"
2. Selecciona "Script"
3. Nómbralo: Dashboard
4. Abre el archivo Dashboard.js
5. Copia TODO el contenido
6. Pégalo en el editor
7. Guarda (💾)
```

### 3.11 DashboardHTML.gs

```
1. Haz clic en el "+" junto a "Archivos"
2. Selecciona "Script"
3. Nómbralo: DashboardHTML
4. Abre el archivo DashboardHTML.js
5. Copia TODO el contenido
6. Pégalo en el editor
7. Guarda (💾)
```

---

## 🌐 PASO 4: Copiar Archivos HTML

Ahora debes agregar los archivos HTML que contienen la interfaz web.

### 4.1 BudgetApp.html

```
1. En el editor Apps Script, haz clic en el "+" junto a "Archivos"
2. Esta vez selecciona "HTML"
3. Nómbralo exactamente: BudgetApp
4. Abre el archivo BudgetApp.html de tu proyecto
5. Copia TODO el contenido
6. Pégalo en el editor
7. Guarda (💾)
```

### 4.2 DashboardTemplate.html

```
1. Haz clic en el "+" junto a "Archivos"
2. Selecciona "HTML"
3. Nómbralo: DashboardTemplate
4. Abre el archivo DashboardTemplate.html de tu proyecto
5. Copia TODO el contenido
6. Pégalo en el editor
7. Guarda (💾)
```

---

## ✅ PASO 5: Verificar Archivos

### 5.1 Lista de Verificación

En el panel izquierdo de Apps Script deberías ver **13 archivos** en total:

**Scripts (.gs):**
- ✅ Config.gs
- ✅ Code.gs
- ✅ RowManager.gs
- ✅ Charts.gs
- ✅ Dialogs.gs
- ✅ Formulas.gs
- ✅ Validation.gs
- ✅ Tracking.gs
- ✅ BudgetApp.gs
- ✅ Dashboard.gs
- ✅ DashboardHTML.gs

**HTML:**
- ✅ BudgetApp.html
- ✅ DashboardTemplate.html

### 5.2 Guardar Todo

1. Haz clic en el icono de **disco (💾)** en la barra superior
2. Espera a que aparezca el mensaje "All changes saved"

---

## 🔐 PASO 6: Autorizar Permisos

### 6.1 Primera Autorización

1. En el editor de Apps Script, busca la función `onOpen` en el archivo Code.gs
2. Haz clic en el menú desplegable donde dice "Select function"
3. Selecciona **"onOpen"**
4. Haz clic en el botón **"Run"** o **"Ejecutar"** (▶️)

### 6.2 Proceso de Autorización

Aparecerá un diálogo de autorización. Sigue estos pasos:

```
1. Click en "Review permissions" o "Revisar permisos"
2. Selecciona tu cuenta de Google
3. Verás un mensaje de advertencia: "Google hasn't verified this app"
4. Click en "Advanced" o "Avanzado"
5. Click en "Go to [nombre del proyecto] (unsafe)" o "Ir a [nombre] (no seguro)"
6. Lee los permisos solicitados:
   - Ver y administrar hojas de cálculo
   - Conectarse a un servicio externo
   - Mostrar y ejecutar contenido web
7. Click en "Allow" o "Permitir"
```

### 6.3 Permisos Necesarios

El sistema necesita estos permisos para:
- 📊 Crear y modificar hojas en tu Google Sheet
- 📈 Crear y actualizar gráficos
- 🌐 Mostrar la interfaz web
- 💾 Leer y escribir datos

📌 **Nota:** Tus datos NUNCA salen de tu Google Drive. Todo permanece privado.

---

## 🔄 PASO 7: Volver a Google Sheets

### 7.1 Recargar la Hoja

1. Cierra la ventana de Apps Script
2. Vuelve a tu Google Sheet
3. **Recarga la página completa:**
   - Windows: Presiona `F5` o `Ctrl + R`
   - Mac: Presiona `Cmd + R`
4. Espera 3-5 segundos

### 7.2 Verificar el Menú

Después de recargar, deberías ver un nuevo menú en la barra superior:

```
📊 Presupuesto
```

Si no aparece:
1. Espera 10 segundos más
2. Recarga nuevamente la página
3. Si aún no aparece, ve al PASO 8 (Solución de Problemas)

---

## 🏗️ PASO 8: Inicializar el Sistema

### 8.1 Ejecutar Inicialización

1. Haz clic en el menú **📊 Presupuesto**
2. Selecciona **🏗️ Inicializar Presupuesto**
3. Verás un mensaje: "Inicializando presupuesto..."
4. Espera entre 10-30 segundos (dependiendo de tu conexión)

### 8.2 Proceso de Inicialización

Durante la inicialización, el sistema:
1. ✅ Crea la hoja **"Budget Planning"** con estructura completa
2. ✅ Crea la hoja **"Budget Tracking"** para transacciones
3. ✅ Crea la hoja **"Categories"** con categorías predefinidas
4. ✅ Crea la hoja **"Settings"** con configuraciones
5. ✅ Crea la hoja **"Budget Dashboard"** para resumen
6. ✅ Crea la hoja **"Charts Dashboard"** para gráficos
7. ✅ Configura formatos, colores y validaciones
8. ✅ Establece fórmulas automáticas

### 8.3 Confirmación

Al finalizar verás un mensaje:
```
✅ Presupuesto inicializado correctamente
```

---

## 🎯 PASO 9: Verificar Instalación

### 9.1 Hojas Creadas

Verifica que se hayan creado las 6 hojas en la parte inferior:

1. **Budget Planning** - Tu hoja principal de presupuesto
2. **Budget Tracking** - Registro de transacciones
3. **Categories** - Catálogo de categorías
4. **Settings** - Configuraciones del sistema
5. **Budget Dashboard** - Resumen ejecutivo
6. **Charts Dashboard** - Gráficos visuales

### 9.2 Menú Completo

Haz clic en **📊 Presupuesto** y verifica que veas todas estas opciones:

```
📊 Presupuesto
├── 🏗️ Inicializar Presupuesto
├── ➕ Agregar Línea
│   ├── 💰 Agregar Ingreso
│   ├── 💳 Agregar Gasto
│   └── 🏦 Agregar Ahorro
├── 🗑️ Eliminar Línea
│   └── Eliminar Línea Seleccionada
├── 🔄 Cambiar Año
├── 📈 Actualizar Gráficos
├── 📊 Reportes
│   ├── Resumen del Presupuesto
│   ├── Análisis Detallado
│   └── Proyección Futura
├── 🚀 Abrir App Web
├── 📊 Abrir Dashboard
└── ❓ Ayuda
```

### 9.3 Prueba Básica

Haz una prueba rápida:

```
1. Ve a la hoja "Budget Planning"
2. Localiza la categoría "Employment (Net)" (fila de INCOME)
3. Haz clic en la celda del mes "Jan"
4. Escribe: 5000
5. Presiona Enter
6. Verifica que la columna "Total 2024" se actualice automáticamente
```

Si todo funciona, ¡la instalación fue exitosa! ✅

---

## 🚀 PASO 10: Primer Uso

### 10.1 Abrir la Aplicación Web

1. Haz clic en **📊 Presupuesto** → **🚀 Abrir App Web**
2. Se abrirá una ventana modal con la aplicación completa
3. Verás 3 pestañas:
   - 📋 **Budget Tracking** - Registro de transacciones
   - 📊 **Budget Planning** - Presupuesto mensual
   - 📈 **Dashboard** - Gráficos y análisis

### 10.2 Agregar Primera Transacción

```
1. En la pestaña "Budget Tracking"
2. Haz clic en el botón "➕ Add Transaction"
3. Llena el formulario:
   - Date: Selecciona la fecha de hoy
   - Type: Income
   - Category: Employment (Net)
   - Amount: 5000
   - Details: Salario mensual
4. Haz clic en "Add Transaction"
5. Verás tu transacción en la tabla
```

### 10.3 Ver Gráficos

```
1. Haz clic en la pestaña "Dashboard"
2. Verás tus gráficos actualizados automáticamente
3. Gráficos incluidos:
   - Income Categories (Donut chart)
   - Expenses Categories (Donut chart)
   - Savings Categories (Donut chart)
   - Monthly Tracked vs Budget (Bar chart)
```

---

## ❌ SOLUCIÓN DE PROBLEMAS

### Problema 1: El menú no aparece

**Síntomas:** No ves el menú "📊 Presupuesto" después de recargar

**Soluciones:**
```
1. Espera 10-15 segundos más y recarga nuevamente
2. Ve a Apps Script → Ejecuta manualmente la función "onOpen"
3. Verifica que todos los archivos estén guardados
4. Cierra completamente el navegador y vuelve a abrir la hoja
5. Verifica que hayas autorizado todos los permisos
```

### Problema 2: Error de autorización

**Síntomas:** Aparece mensaje de error al autorizar permisos

**Soluciones:**
```
1. Ve a Apps Script
2. En el menú superior, click en "Run" (▶️)
3. Selecciona la función "onOpen"
4. Click en "Run" o "Ejecutar"
5. Vuelve a intentar el proceso de autorización
6. Si persiste, intenta desde una ventana de incógnito
```

### Problema 3: Inicialización falla

**Síntomas:** Error al inicializar o no se crean todas las hojas

**Soluciones:**
```
1. Elimina manualmente cualquier hoja creada parcialmente
2. Recarga la página
3. Espera 10 segundos
4. Intenta inicializar nuevamente
5. Verifica tu conexión a internet
6. Si tienes muchas hojas en el documento, elimina las que no necesites
```

### Problema 4: Funciones no responden

**Síntomas:** Los botones del menú no hacen nada

**Soluciones:**
```
1. Abre la consola de JavaScript (F12)
2. Ve a la pestaña "Console"
3. Busca mensajes de error en rojo
4. Recarga la página
5. Verifica que no haya errores de sintaxis en Apps Script
6. Revisa que hayas copiado todos los archivos correctamente
```

### Problema 5: Gráficos no se crean

**Síntomas:** La hoja "Charts Dashboard" está vacía

**Soluciones:**
```
1. Primero ingresa algunos datos en "Budget Planning"
2. Ve a 📊 Presupuesto → 📈 Actualizar Gráficos
3. Espera 10-15 segundos
4. Verifica que tengas al menos un mes con datos
5. Recarga la hoja de Charts Dashboard
```

### Problema 6: App Web no abre

**Síntomas:** Error al intentar abrir la aplicación web

**Soluciones:**
```
1. Verifica que hayas copiado BudgetApp.html correctamente
2. Ve a Apps Script y busca errores en el archivo
3. Verifica que el nombre sea exactamente "BudgetApp" (sin espacios)
4. Reautoriza los permisos
5. Intenta ejecutar manualmente la función "openBudgetApp" desde Apps Script
```

---

## 🔒 SEGURIDAD Y PRIVACIDAD

### Tus Datos Están Seguros

✅ **Almacenamiento local:** Todos tus datos se guardan en tu Google Drive personal
✅ **Sin servidores externos:** El código se ejecuta completamente en tu navegador
✅ **Control total:** Solo tú tienes acceso a tu información
✅ **Sin conexiones externas:** No se envía información a terceros
✅ **Privacidad garantizada:** Google Apps Script es un servicio seguro de Google

### Permisos Explicados

Los permisos solicitados se usan para:
- 📊 **Ver y administrar hojas:** Crear, leer y modificar las hojas de tu presupuesto
- 🌐 **Mostrar contenido web:** Presentar la interfaz web de la aplicación
- 📈 **Crear gráficos:** Generar visualizaciones de tus datos
- 💾 **Acceso a datos:** Leer y escribir los valores de tu presupuesto

---

## 📱 ACCESO DESDE MÓVIL

### Instalación en Móvil

1. Descarga la app **"Google Sheets"** desde:
   - 🍎 App Store (iOS)
   - 🤖 Google Play (Android)

2. Abre la app y accede con tu cuenta de Google

3. Busca tu hoja "Mi Presupuesto Personal"

4. Abre la hoja

5. Los menús personalizados estarán disponibles en el menú ⋮ (tres puntos)

### Funcionalidad Móvil

✅ **Agregar transacciones:** Funciona perfecto desde móvil
✅ **Ver gráficos:** Los gráficos se visualizan correctamente
✅ **Editar datos:** Puedes modificar valores directamente
✅ **Reportes:** Generación de reportes disponible
❌ **App Web:** La interfaz web completa funciona mejor en desktop

---

## 🎓 PRÓXIMOS PASOS

### 1. Familiarízate con la Interfaz

```
Día 1: Explora cada hoja y entiende su propósito
Día 2: Prueba agregar categorías y transacciones
Día 3: Experimenta con los gráficos y reportes
```

### 2. Personaliza tu Presupuesto

```
1. Edita Config.gs para cambiar:
   - Formato de moneda
   - Categorías predefinidas
   - Colores del sistema
   - Años disponibles

2. Guarda los cambios

3. Recarga la hoja

4. Reinicializa si es necesario
```

### 3. Aprende las Funciones Avanzadas

```
- Filtros en Budget Tracking
- Sincronización automática
- Proyecciones futuras
- Análisis detallado
- Exportación a PDF
```

### 4. Consulta la Documentación

Lee estos archivos para más información:
- **README.md** - Documentación completa del sistema
- **GUIA_APP_WEB.md** - Guía de la aplicación web
- **GUIA_DASHBOARD.md** - Guía del dashboard
- **LOGICA_DEL_SISTEMA.md** - Cómo funciona internamente

---

## 📞 SOPORTE

### Ayuda Integrada

Dentro de tu hoja:
```
📊 Presupuesto → ❓ Ayuda
```

### Recursos Útiles

- [Documentación de Google Sheets](https://support.google.com/docs/answer/6000292)
- [Guía de Apps Script](https://developers.google.com/apps-script)
- [Fórmulas de Google Sheets](https://support.google.com/docs/table/25273)

---

## ✅ CHECKLIST FINAL

Marca cada item cuando lo completes:

### Configuración Inicial
- [ ] Crear Google Sheet
- [ ] Abrir Apps Script
- [ ] Copiar todos los archivos .js (11 archivos)
- [ ] Copiar todos los archivos .html (2 archivos)
- [ ] Guardar todos los cambios
- [ ] Autorizar permisos
- [ ] Recargar Google Sheet
- [ ] Ver el menú "📊 Presupuesto"

### Inicialización
- [ ] Ejecutar "Inicializar Presupuesto"
- [ ] Verificar creación de 6 hojas
- [ ] Verificar menú completo
- [ ] Hacer prueba básica de fórmulas

### Primer Uso
- [ ] Abrir App Web
- [ ] Agregar primera transacción
- [ ] Ver gráficos en Dashboard
- [ ] Probar agregar categoría
- [ ] Generar un reporte

### Personalización
- [ ] Leer documentación completa
- [ ] Personalizar categorías (opcional)
- [ ] Cambiar formato de moneda (opcional)
- [ ] Ajustar colores (opcional)

---

## 🎉 ¡FELICIDADES!

Has completado exitosamente el despliegue de tu **Sistema de Presupuesto Personal** en Google Sheets y Apps Script.

### Lo que ahora puedes hacer:

✅ Gestionar tus ingresos, gastos y ahorros
✅ Registrar transacciones detalladas
✅ Ver gráficos interactivos en tiempo real
✅ Generar reportes y análisis
✅ Planificar tu presupuesto mensual y anual
✅ Sincronizar datos automáticamente
✅ Acceder desde cualquier dispositivo
✅ Compartir con familia o equipo

---

## 📈 Tu Viaje Financiero Comienza Aquí

**Recuerda:**
- Actualiza tu presupuesto regularmente
- Revisa tus gráficos semanalmente
- Genera reportes mensualmente
- Ajusta tu planificación según necesites

---

**¿Listo para tomar control de tus finanzas? 🚀**

**¡Comienza ahora!** 💰📊

---

*Última actualización: Noviembre 2024*
*Versión: 2.0*


# ⚡ Despliegue Rápido - 10 Minutos

## 🎯 Pasos Rápidos

### 1️⃣ Crear Google Sheet (1 min)
```
1. Ir a sheets.google.com
2. Crear hoja nueva
3. Nombrarla "Mi Presupuesto"
```

### 2️⃣ Abrir Apps Script (30 seg)
```
Extensiones → Apps Script
```

### 3️⃣ Copiar 11 Archivos JavaScript (5 min)

**ORDEN IMPORTANTE:**

| Orden | Archivo Apps Script | Archivo Fuente | Acción |
|-------|-------------------|----------------|---------|
| 1 | `Config.gs` | `Config.js` | Nuevo → Script |
| 2 | `Code.gs` | `Code.js` | Reemplazar existente |
| 3 | `RowManager.gs` | `RowManager.js` | Nuevo → Script |
| 4 | `Charts.gs` | `Charts.js` | Nuevo → Script |
| 5 | `Dialogs.gs` | `Dialogs.js` | Nuevo → Script |
| 6 | `Formulas.gs` | `Formulas.js` | Nuevo → Script |
| 7 | `Validation.gs` | `Validation.js` | Nuevo → Script |
| 8 | `Tracking.gs` | `Tracking.js` | Nuevo → Script |
| 9 | `BudgetApp.gs` | `BudgetApp.js` | Nuevo → Script |
| 10 | `Dashboard.gs` | `Dashboard.js` | Nuevo → Script |
| 11 | `DashboardHTML.gs` | `DashboardHTML.js` | Nuevo → Script |

**Para cada archivo:**
```
+ (junto a Archivos) → Script → Nombrar → Copiar contenido → Pegar → 💾 Guardar
```

### 4️⃣ Copiar 2 Archivos HTML (2 min)

| Orden | Archivo Apps Script | Archivo Fuente |
|-------|-------------------|----------------|
| 1 | `BudgetApp.html` | `BudgetApp.html` |
| 2 | `DashboardTemplate.html` | `DashboardTemplate.html` |

**Para cada archivo:**
```
+ (junto a Archivos) → HTML → Nombrar → Copiar contenido → Pegar → 💾 Guardar
```

### 5️⃣ Autorizar (1 min)
```
1. En Apps Script: Seleccionar función "onOpen"
2. Click en Run (▶️)
3. Review Permissions
4. Advanced → Go to project (unsafe)
5. Allow
```

### 6️⃣ Recargar Sheet (30 seg)
```
1. Cerrar Apps Script
2. Volver a Google Sheet
3. F5 o Cmd+R
4. Esperar 5 segundos
5. Ver menú "📊 Presupuesto"
```

### 7️⃣ Inicializar (30 seg)
```
📊 Presupuesto → 🏗️ Inicializar Presupuesto
```

Esperar 10-30 segundos hasta ver: ✅ Presupuesto inicializado correctamente

---

## ✅ Verificación Rápida

### Hojas Creadas (6)
- [ ] Budget Planning
- [ ] Budget Tracking
- [ ] Categories
- [ ] Settings
- [ ] Budget Dashboard
- [ ] Charts Dashboard

### Menú Completo
- [ ] 📊 Presupuesto aparece en la barra superior
- [ ] Todas las opciones visibles al hacer clic

### Prueba Funcional
```
1. Budget Planning → Celda "Jan" de Employment → Escribir 5000 → Enter
2. Verificar que "Total 2024" se actualice
3. 📊 Presupuesto → 🚀 Abrir App Web
4. Verificar que abre la aplicación
```

---

## 🆘 Problemas Comunes

| Problema | Solución |
|----------|----------|
| Menú no aparece | F5 + Esperar 10 seg |
| Error de permisos | Apps Script → Run onOpen |
| Inicialización falla | Eliminar hojas parciales → Reintentar |
| App no abre | Verificar nombre "BudgetApp.html" exacto |

---

## 📋 Archivos Necesarios

### Total: 13 archivos

**JavaScript (11):**
1. Config.js
2. Code.js
3. RowManager.js
4. Charts.js
5. Dialogs.js
6. Formulas.js
7. Validation.js
8. Tracking.js
9. BudgetApp.js
10. Dashboard.js
11. DashboardHTML.js

**HTML (2):**
1. BudgetApp.html
2. DashboardTemplate.html

---

## 🚀 Primer Uso

```
1. 📊 Presupuesto → 🚀 Abrir App Web
2. Pestaña "Budget Tracking"
3. Click "Add Transaction"
4. Llenar formulario
5. Ver tu primera transacción
6. Ir a pestaña "Dashboard"
7. Ver tus gráficos
```

---

## 📞 Más Ayuda

Ver: `DESPLIEGUE_GOOGLE.md` para instrucciones detalladas.

---

**Tiempo total estimado: 10 minutos** ⏱️

¡Buena suerte! 🎉


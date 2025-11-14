# 🚀 Guía Rápida de Instalación

## Instalación en 5 Pasos

### 📋 Paso 1: Crear Google Sheet
1. Abre [Google Sheets](https://sheets.google.com)
2. Crea una nueva hoja
3. Nómbrala "Mi Presupuesto"

### 💻 Paso 2: Abrir Apps Script
1. En el menú: **Extensiones** → **Apps Script**
2. Se abrirá una nueva ventana

### 📝 Paso 3: Copiar los Archivos

Debes crear 6 archivos en Apps Script. Para cada uno:

#### 1️⃣ Config.gs
```
- Click en el + junto a "Archivos"
- Selecciona "Script"
- Nómbralo: Config
- Copia el contenido de Config.js
- Pega en el editor
```

#### 2️⃣ Code.gs
```
- Ya existe un archivo Code.gs
- Borra su contenido
- Copia el contenido de Code.js
- Pega en el editor
```

#### 3️⃣ RowManager.gs
```
- Click en el +
- Selecciona "Script"
- Nómbralo: RowManager
- Copia el contenido de RowManager.js
- Pega en el editor
```

#### 4️⃣ Charts.gs
```
- Click en el +
- Selecciona "Script"
- Nómbralo: Charts
- Copia el contenido de Charts.js
- Pega en el editor
```

#### 5️⃣ Dialogs.gs
```
- Click en el +
- Selecciona "Script"
- Nómbralo: Dialogs
- Copia el contenido de Dialogs.js
- Pega en el editor
```

#### 6️⃣ Formulas.gs
```
- Click en el +
- Selecciona "Script"
- Nómbralo: Formulas
- Copia el contenido de Formulas.js
- Pega en el editor
```

### 💾 Paso 4: Guardar y Recargar
1. Click en el icono de **disco** (💾) para guardar
2. Cierra la ventana de Apps Script
3. **Recarga** tu Google Sheet (F5 o Cmd+R)
4. Espera 3-5 segundos

### 🔐 Paso 5: Autorizar Permisos

La primera vez que ejecutes el script:

1. Aparecerá un nuevo menú: **📊 Presupuesto**
2. Click en **📊 Presupuesto** → **🏗️ Inicializar Presupuesto**
3. Aparecerá un diálogo de autorización:
   - Click en **"Continuar"**
   - Selecciona tu cuenta de Google
   - Click en **"Avanzado"**
   - Click en **"Ir a [nombre proyecto] (no seguro)"**
   - Click en **"Permitir"**
4. Espera mientras se crea la estructura
5. ¡Listo! Verás el mensaje "✅ Presupuesto inicializado correctamente"

---

## 🎯 Primeros Pasos Después de Instalar

### 1️⃣ Explorar las Hojas Creadas
Verás 4 hojas nuevas:
- **Budget Planning** - Tu hoja principal
- **Categories** - Listado de categorías
- **Charts Dashboard** - Tus gráficos
- **Settings** - Configuraciones

### 2️⃣ Ingresar Tus Primeros Datos
1. Ve a la hoja **Budget Planning**
2. Encuentra una categoría (ej: "Employment (Net)")
3. Click en la celda del mes "Jan"
4. Ingresa un valor (ej: 10000000)
5. Presiona Enter
6. ¡Los totales se calculan automáticamente!

### 3️⃣ Agregar Tu Primera Categoría
1. Click en **📊 Presupuesto** → **➕ Agregar Línea** → **💳 Agregar Gasto**
2. Escribe el nombre (ej: "Gimnasio")
3. Click OK
4. ¡Aparecerá tu nueva categoría!

### 4️⃣ Ver Tus Gráficos
1. Click en **📊 Presupuesto** → **📈 Actualizar Gráficos**
2. Ve a la hoja **Charts Dashboard**
3. ¡Disfruta tus visualizaciones!

---

## ❓ ¿Problemas?

### El menú no aparece
✅ **Solución:** Recarga la página (F5 o Cmd+R) y espera 5 segundos

### Error al autorizar
✅ **Solución:** 
1. Ve a Apps Script
2. Ejecuta manualmente `onOpen()` 
3. Autoriza los permisos

### Los gráficos no se ven
✅ **Solución:** Ingresa algunos datos primero, luego actualiza los gráficos

---

## 📱 ¿Necesitas Ayuda?

Dentro de tu hoja de Google Sheets:
- Click en **📊 Presupuesto** → **❓ Ayuda**

O consulta el archivo **README.md** para documentación completa.

---

## ✨ ¡Felicidades!

Ya tienes tu planificador de presupuesto funcionando.

**Consejo:** Empieza ingresando los datos de un mes completo para ver todo el poder del sistema.

¡Disfruta! 🎉


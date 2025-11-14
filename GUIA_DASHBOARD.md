# 📊 Guía del Dashboard - Budget Planner

## Vista General

El sistema incluye **2 versiones del Dashboard** que replican y mejoran el diseño original de Excel:

1. **Dashboard en Hoja de Google Sheets** - Versión nativa integrada
2. **Dashboard HTML Interactivo** - Versión web moderna con gráficos dinámicos

---

## 🎨 Componentes del Dashboard

### 1. Encabezado con Selectores

```
╔═══════════════════════════════════════════════════╗
║           BUDGET DASHBOARD                        ║
║  ┌─────────────────┬───────────────────┐         ║
║  │ Year: 2024 ▼    │ Period: Total Year ▼ │       ║
║  └─────────────────┴───────────────────┘         ║
╚═══════════════════════════════════════════════════╝
```

**Funcionalidad:**
- **Selector de Año**: Cambia entre 2024-2030
- **Selector de Período**: Total Year, Q1-Q4, o meses individuales

---

### 2. Tarjetas de Métricas Clave

```
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│ Period          │  │ Period Tracking │  │ Period Savings  │
│ Completed       │  │ Balance         │  │ Balance         │
│                 │  │                 │  │                 │
│     42%         │  │  $13,644,822    │  │ You are saving: │
│                 │  │ of tracked      │  │      16%        │
│                 │  │ income left     │  │ of your income  │
└─────────────────┘  └─────────────────┘  └─────────────────┘
```

**Métricas calculadas automáticamente:**

#### a) **Period Completed**
- Muestra el % del año transcurrido
- Cálculo: `(Mes actual / 12) * 100`
- Ejemplo: Octubre = 83%

#### b) **Period Tracking Balance**
- Dinero no asignado aún
- Cálculo: `Ingresos - Gastos - Ahorros`
- Alerta si es negativo (gastos exceden ingresos)

#### c) **Period Savings Balance**
- % de ingresos que estás ahorrando
- Cálculo: `(Ahorros / Ingresos) * 100`
- Meta recomendada: 20%

---

### 3. Tabla Break Down

```
╔═══════════════════════════════════════════════════════════════════╗
║              Break Down - 2024 (Total Year)                       ║
╠═══════════════════════════════════════════════════════════════════╣
║ Category              │ Tracked  │ Budget │ % Compl│ Remaining    ║
╠═══════════════════════════════════════════════════════════════════╣
║ 💰 INCOME                                                          ║
║ Employment (Net)      │ 84,493   │120,000 │ 70.4%  │ 35,507       ║
║ Dividends             │    843   │    360 │234.4%  │     -        ║
║ Total                 │ 85,337   │120,000 │ 71.1%  │ 34,663       ║
╠═══════════════════════════════════════════════════════════════════╣
║ 💳 EXPENSES                                                        ║
║ Housing               │ 26,632   │ 50,226 │ 53.0%  │ 23,594       ║
║ General               │ 21,717   │ 36,000 │ 60.3%  │ 14,283       ║
║ Loans & CC Payment    │ 12,271   │  7,229 │169.7%  │   -          ║
║ Total                 │ 71,692   │ 50,226 │142.7%  │   -          ║
╠═══════════════════════════════════════════════════════════════════╣
║ 🏦 SAVINGS                                                         ║
║ Emergency Found       │      -   │     -  │   -    │   -          ║
║ Total                 │      -   │     -  │   -    │   -          ║
╚═══════════════════════════════════════════════════════════════════╝
```

**Columnas:**
- **Tracked**: Valor real gastado/ingresado
- **Budget**: Presupuesto planificado (próxima versión)
- **% Compl.**: Porcentaje ejecutado
- **Remaining**: Cuánto falta por ejecutar
- **Excess**: Cuánto se excedió el presupuesto

---

### 4. Gráficos de Resumen

#### a) **Income Categories (Donut Chart)**
```
     Dividends 1%
        ╱────────╲
       │          │
       │ Employment│
       │   (Net)   │
       │    99%    │
        ╲────────╱
```
- Muestra proporción de cada fuente de ingreso
- Ayuda a identificar dependencias

#### b) **Expenses Categories (Donut Chart)**
```
        Housing 37%
      ╱──────────────╲
     │  Motorcycle 2%  │
     │  Loans 17%      │
     │  General 30%    │
     │  Others 14%     │
      ╲──────────────╱
```
- Visualiza distribución de gastos
- Identifica categorías dominantes
- Facilita optimización

#### c) **Savings Categories (Donut Chart)**
- Similar a los anteriores
- Muestra distribución de ahorros
- Indica dónde se concentra tu patrimonio

#### d) **Tracked vs Budget (Bar Chart)**
```
$12M ┤                                    ██
     │                        ██          ██
$10M ┤           ██           ██    ██    ██
     │     ██    ██     ██    ██    ██    ██
 $8M ┤     ██    ██     ██    ██    ██    ██
     │     ██    ██     ██    ██    ██    ██
 $6M ┤ ██  ██ ██ ██ ██  ██ ██ ██ ██ ██ ██ ██
     └─────────────────────────────────────────
       Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec

     ██ Income    ██ Expenses    ██ Savings
```

**Controles interactivos:**
- ☑ Income
- ☑ Expenses
- ☑ Savings
- ☑ Budget

Activa/desactiva cada serie para comparar.

---

## 🚀 Cómo Usar el Dashboard

### Opción 1: Dashboard en Hoja (Nativo)

#### **Crear/Actualizar**
```
Menú → 📊 Presupuesto → 📊 Dashboard → Actualizar Dashboard
```

**Ventajas:**
- ✅ Integrado directamente en Google Sheets
- ✅ Se exporta con el archivo
- ✅ Imprimible
- ✅ Funciona offline

**Cuándo usar:**
- Para reportes formales
- Para imprimir
- Para compartir como PDF

#### **Abrir**
```
Menú → 📊 Presupuesto → 📊 Dashboard → Abrir Dashboard (Hoja)
```
- Navega automáticamente a la hoja "Budget Dashboard"

---

### Opción 2: Dashboard HTML (Interactivo)

#### **Abrir**
```
Menú → 📊 Presupuesto → 📊 Dashboard → Abrir Dashboard HTML
```

**Se abre un sidebar con el dashboard web interactivo.**

**Ventajas:**
- ✅ Gráficos interactivos (hover, zoom)
- ✅ Diseño moderno y responsivo
- ✅ Actualización en tiempo real
- ✅ Filtros dinámicos
- ✅ Animaciones suaves

**Cuándo usar:**
- Para análisis interactivo
- Para presentaciones
- Para explorar datos dinámicamente

---

## 🎯 Casos de Uso

### 1. Revisión Mensual
```
1. Ingresa los datos del mes
2. Abre el Dashboard HTML
3. Revisa las 3 métricas clave:
   - ¿Estoy en tiempo? (Period Completed)
   - ¿Tengo balance positivo? (Tracking Balance)
   - ¿Estoy ahorrando suficiente? (Savings Balance)
4. Analiza el Break Down:
   - ¿Qué categorías están sobre presupuesto?
   - ¿Dónde puedo optimizar?
```

### 2. Presentación a Socios/Familia
```
1. Actualiza Dashboard (Hoja)
2. Exporta a PDF
3. O presenta el Dashboard HTML en pantalla
4. Resalta las métricas clave
5. Muestra los gráficos de distribución
```

### 3. Planificación Anual
```
1. Cambia el selector de Año a 2025
2. Revisa el gráfico Tracked vs Budget
3. Identifica patrones estacionales
4. Ajusta presupuestos para categorías problemáticas
```

### 4. Identificar Problemas
```
Si Period Tracking Balance es NEGATIVO:
  → Estás gastando más de lo que ingresas
  → Revisa la tabla Break Down
  → Encuentra categorías con Excess
  → Reduce gastos en esas áreas

Si Savings Balance es < 10%:
  → No estás ahorrando lo suficiente
  → Aumenta las contribuciones a Savings
  → O reduce Expenses
```

---

## 🎨 Personalización del Dashboard

### Cambiar Colores

Edita `Config.js`:
```javascript
const SECTION_COLORS = {
  INCOME: '#93c47d',      // Tu color para Income
  EXPENSES: '#ea9999',    // Tu color para Expenses
  SAVINGS: '#6fa8dc',     // Tu color para Savings
  HEADER: '#2c3e50',      // Color del encabezado
  TOTAL: '#f1c232'        // Color de totales
};
```

### Agregar Nuevas Métricas

Edita `Dashboard.js`, función `calculateDashboardMetrics()`:
```javascript
return {
  periodCompleted: periodCompleted,
  trackingBalance: trackingBalance,
  savingsPercent: savingsPercent,
  // Agregar aquí:
  monthlyAverage: avgIncome,
  netWorth: totalSavings
};
```

### Modificar Layout

Edita `DashboardTemplate.html`:
- Cambia `.metrics-container` de `grid-template-columns: repeat(3, 1fr)` a `repeat(4, 1fr)` para 4 tarjetas
- Ajusta `.charts-grid` para cambiar disposición de gráficos

---

## 📊 Interpretación de Métricas

### Period Completed

| Valor | Interpretación |
|-------|----------------|
| 0-25% | Primer trimestre del año |
| 25-50% | Segundo trimestre |
| 50-75% | Tercer trimestre |
| 75-100% | Último trimestre |

**Uso:** Comparar con % de presupuesto ejecutado. Si gastas 75% del presupuesto en 50% del año, vas mal.

### Tracking Balance

| Valor | Interpretación | Acción |
|-------|----------------|--------|
| > $0 | Tienes superávit | ✅ Buen estado |
| = $0 | Balance perfecto | ✅ Equilibrado |
| < $0 | Déficit (gastaste más de lo que ingresaste) | ⚠️ Reducir gastos |

### Savings Balance %

| Valor | Interpretación |
|-------|----------------|
| 0-5% | ⚠️ Insuficiente |
| 5-10% | 🟡 Mínimo aceptable |
| 10-20% | ✅ Bueno |
| 20-30% | 🌟 Excelente |
| >30% | 🏆 Excepcional |

**Meta recomendada:** 20% de tus ingresos

---

## 🔄 Actualización Automática

### Cuándo se Actualiza

El Dashboard se actualiza automáticamente cuando:
- Inicializas el presupuesto
- Ejecutas "Actualizar Dashboard"
- Cambias el año (en Dashboard HTML)

### Actualización Manual

Si los datos cambian:
```
Menú → 📊 Presupuesto → 📊 Dashboard → Actualizar Dashboard
```

---

## 🖨️ Exportar Dashboard

### Como PDF
```
1. Abre Dashboard (Hoja)
2. Archivo → Descargar → PDF
3. Configurar:
   - Orientación: Horizontal
   - Papel: Carta/A4
   - Escala: Ajustar a la página
4. Exportar
```

### Como Imagen
```
1. Abre Dashboard HTML
2. Toma captura de pantalla (Cmd+Shift+4 en Mac)
3. O usa herramientas del navegador
```

---

## 🎯 Mejores Prácticas

### 1. Actualiza el Dashboard Semanalmente
- Mantén los datos frescos
- Identifica problemas temprano
- Ajusta curso según necesario

### 2. Revisa las 3 Métricas Clave
- Period Completed: ¿Voy a tiempo?
- Tracking Balance: ¿Tengo balance positivo?
- Savings: ¿Estoy ahorrando lo suficiente?

### 3. Usa el Break Down para Detalles
- Identifica categorías problemáticas
- Encuentra oportunidades de ahorro
- Valida que todo cuadre

### 4. Analiza Tendencias con Gráficos
- ¿Hay meses con gastos anormales?
- ¿Los ingresos son estables?
- ¿Los ahorros crecen consistentemente?

### 5. Comparte Regularmente
- Con familia/socios
- En reuniones de planificación
- Para toma de decisiones

---

## 🐛 Solución de Problemas

### Dashboard no se crea
**Problema:** Error al ejecutar "Actualizar Dashboard"

**Solución:**
```
1. Verifica que Budget Planning exista
2. Ejecuta: Menú → Herramientas → Validar Sistema
3. Si hay errores, ejecuta: Reparar Fórmulas
4. Intenta crear el Dashboard nuevamente
```

### Gráficos no aparecen
**Problema:** Los gráficos están en blanco

**Solución:**
```
1. Verifica que tengas datos ingresados
2. Los gráficos requieren valores > 0
3. Ingresa datos de ejemplo (EJEMPLO_DATOS.md)
4. Actualiza Dashboard nuevamente
```

### Métricas muestran "--"
**Problema:** Las métricas no cargan

**Solución:**
```
1. Asegúrate de tener datos en Budget Planning
2. Verifica que las secciones Income/Expenses existan
3. Ejecuta: Validar Sistema
4. Recarga el Dashboard
```

### Dashboard HTML no abre
**Problema:** Error al abrir Dashboard HTML

**Solución:**
```
1. Verifica que el archivo DashboardTemplate.html esté en Apps Script
2. Revisa la consola de Apps Script por errores
3. Asegúrate de tener permisos autorizados
4. Intenta "Actualizar Dashboard" primero
```

---

## 📈 Próximas Mejoras

- [ ] Columna de "Budget" editable en Break Down
- [ ] Cálculo automático de % Complete
- [ ] Alertas cuando excedes presupuesto
- [ ] Comparación año vs año anterior
- [ ] Exportación automática a email
- [ ] Dashboard en modo oscuro

---

## ✨ Resumen

El Dashboard es la **vista ejecutiva** de tu presupuesto:
- ✅ 3 métricas clave al instante
- ✅ Tabla detallada de todas las categorías
- ✅ 4 gráficos para análisis visual
- ✅ 2 versiones: Hoja nativa + HTML interactivo
- ✅ Actualización con 1 clic

**Usa el Dashboard para:**
- Revisar tu salud financiera rápidamente
- Identificar áreas problemáticas
- Presentar a otros
- Tomar decisiones informadas

¡Disfruta tu nuevo Dashboard! 📊✨


# BudgetApp - Documentación del Proyecto

Aplicación nativa de gestión de presupuesto personal para iOS, iPadOS y macOS, construida con Swift y SwiftUI.

**🔐 Características de Seguridad**: Autenticación multi-método, encriptación AES-256, sincronización iCloud  
**🌍 Multi-idioma**: Soporte completo para Inglés y Español  
**📊 Visualización**: 30 diagramas técnicos Mermaid para arquitectura completa

---

## 📚 Documentación

### [PLAN_REFACTORIZACION.md](./PLAN_REFACTORIZACION.md)

**Documento completo y consolidado de 13,300+ líneas** que incluye:

#### Arquitectura y Setup
- Arquitectura del proyecto con targets iOS, macOS y BudgetCore
- **15 pasos detallados** para crear el proyecto en Xcode
- Configuración de CloudKit, signing y capabilities
- Estructura completa de carpetas y archivos
- **18 diagramas de arquitectura** en Mermaid

#### Implementación
- **Modelos SwiftData**: Category, BudgetEntry, Transaction, Settings, **User**
- **ViewModels**: BudgetViewModel, TransactionViewModel, DashboardViewModel
- **Services**: 
  - DataService (actor-based, thread-safe)
  - CloudSyncService (sincronización bidireccional)
  - CalculationService (caching optimizado)
  - **AuthenticationService** (Apple ID, Google, Biometric, Email/Password)
  - **EncryptionService** (AES-256-GCM)
  - **KeychainService** (almacenamiento seguro)
  - **SecurityManager** (app lock, auto-lock)
- **Views**: Implementación completa para iOS, iPadOS y macOS
- **Swift Charts**: 4 tipos de gráficos interactivos
- **CloudKit Sync**: Estrategia de sincronización y resolución de conflictos

#### Seguridad y Autenticación 🆕
- **Sign in with Apple**: Implementación completa con ASAuthorizationController
- **Google Sign-In**: Integración con GoogleSignIn SDK
- **Biometric Auth**: Face ID / Touch ID / Optic ID usando LocalAuthentication
- **Email/Password**: Autenticación tradicional con hashing seguro
- **Encriptación**: AES-256-GCM para datos sensibles (montos, transacciones)
- **Keychain**: Almacenamiento seguro de keys y tokens
- **Privacy Manifest**: Declaración completa de datos recolectados
- **Account Deletion**: Cumplimiento GDPR
- **5 Capas de Seguridad**: Defense in Depth approach

#### Diseño y UX
- **Liquid Glass / Glassmorphism**: Efectos de vidrio con Materials de SwiftUI
- **Apple Human Interface Guidelines**: Cumplimiento completo de estándares
- **Layout y Spacing**: Convenciones de espaciado (4pt-24pt)
- **Typography**: Sistema de fuentes San Francisco con Dynamic Type
- **Color System**: Colores semánticos adaptativos para dark/light mode
- **Iconografía**: SF Symbols 5.0 y tamaños recomendados
- **Accesibilidad**: VoiceOver, Dynamic Type, Reduce Motion, Increase Contrast
- **Platform-Specific**: Optimizaciones para iPhone, iPad y Mac

#### Internacionalización 🆕
- **Soporte Multi-idioma**: Inglés y Español
- **Localizable.strings**: Strings completos para ambos idiomas
- **LanguageManager**: Cambio dinámico de idioma en runtime
- **Number/Date Formatting**: Localizado según región
- **Right-to-Left**: Preparado para futuras expansiones

#### Deployment a App Store
- **Preparación**: Versioning, app icons, privacy manifest
- **Code Signing**: App IDs, provisioning profiles, certificates
- **Assets**: Screenshots (todos los tamaños), capturas automáticas
- **App Store Connect**: Metadata, descriptions, keywords, pricing
- **TestFlight**: Internal y external testing
- **Review Process**: Submission, timeline, troubleshooting
- **Post-Release**: Métricas, crash reports, updates
- **Automatización**: Fastlane para CI/CD
- **Mac App Store**: Notarization, sandboxing, diferencias específicas
- **9 fases de deployment** detalladas paso a paso

#### Conceptos Swift/SwiftUI Avanzados 🆕
Sección educativa profunda y exhaustiva que explica (50+ conceptos):

**Conceptos Fundamentales**:
- **Memory Management**: ARC internals, retain cycles, weak/unowned patterns, Task lifecycle
- **Layout System**: Layout protocol, GeometryReader optimization, coordinate spaces, custom alignment guides
- **Animation Architecture**: Transaction system, implicit vs explicit animations, matchedGeometryEffect, spring physics, TimelineView
- **Navigation Patterns**: NavigationStack vs NavigationSplitView, programmatic navigation, deep linking, state restoration
- **Rendering Pipeline**: View identity, body evaluation triggers, diffing algorithm, some View vs any View
- **Instruments & Profiling**: Time Profiler, Allocations, Leaks, SwiftUI layout debugging
- **Accessibility**: VoiceOver optimization, Dynamic Type, reduce motion, color contrast

**Inline en Modelos (Día 3-4)**:
- **@Model Internals**: Macro expansion, código generado, backing storage
- **Schema Evolution**: Lightweight y heavyweight migrations, VersionedSchema
- **Relationship Performance**: Faulting, prefetching, N+1 query problem, delete rules
- **Index Strategies**: Qué indexar, trade-offs, impact measurement
- **Batch Operations**: Optimizaciones 10-100x más rápidas
- **CloudKit Integration**: Conflict resolution, CKMergePolicy, network handling
- **ModelActor Pattern**: Thread safety garantizado

**Inline en Servicios (Día 5-7)**:
- **Actor Isolation**: Sendable protocol, nonisolated, reentrancy, actor hopping
- **Structured Concurrency**: TaskGroup, async let, task cancellation, priorities
- **Error Handling**: Typed errors, Result type, error recovery con retry
- **Caching Strategies**: Actor-isolated cache, NSCache, cache invalidation

**Inline en Utilities (Día 8-10)**:
- **Property Wrappers Custom**: Con projection, async wrappers
- **Result Builders Internals**: @resultBuilder implementation, buildBlock, buildOptional
- **Protocol-Oriented Design**: Associated types, protocol extensions, generic constraints
- **Generics Avanzados**: Phantom types, multiple constraints
- **KeyPath Dynamics**: Composition, type-safe references

**Inline en ViewModels (Día 11-15)**:
- **@Observable Deep Dive**: Macro expansion, fine-grained observation, @ObservationIgnored
- **@MainActor Profundo**: Class vs methods, MainActor.run, nonisolated
- **Combine Integration**: Debouncing, throttling, combining publishers
- **Memory Management**: Retain cycles, delegates, detached tasks
- **State Machines**: Simple y advanced patterns

**Secciones Especializadas Completas**:
- **Swift Charts Avanzado**: 6 tipos de charts, composition, interaction, custom scales, accessibility, performance
- **Widgets y App Extensions**: WidgetKit, Intent-based widgets, Live Activities, Dynamic Island, Lock Screen widgets
- **Testing Avanzado**: Async testing, SwiftData testing, UI testing, snapshot testing, performance testing
- **Accessibility Deep Dive**: VoiceOver para Budget App, Dynamic Type implementation, colorblind support
- **Memory & Performance Profiling**: Detectar leaks, app launch optimization, Instruments workflows

#### Diagramas Técnicos (30 diagramas Mermaid)
- **Arquitectura General**: 4 diagramas de estructura del proyecto
- **Flujos de Datos**: 5 diagramas de MVVM, models, CloudKit sync
- **Seguridad**: 3 diagramas de clasificación, encriptación y acceso
- **Autenticación**: 3 diagramas de flujos de login y métodos
- **Manejo de Errores**: 6 diagramas de clasificación, red, datos, validación, recuperación
- **State Machine**: 3 diagramas de ciclo de vida de la app
- **Flujos de Usuario**: 6 diagramas de navegación e interacción

#### Cumplimiento con Apple 🆕
- **App Store Review Guidelines**: Checklist completo
- **Human Interface Guidelines**: Implementación de patrones
- **Privacy Requirements**: Manifest, permissions, transparencia
- **Accessibility Standards**: WCAG 2.1 Level AA
- **Performance Metrics**: Benchmarks esperados
- **Security Requirements**: Encriptación, secure storage
- **Info.plist entries**: Configuración completa para iOS y macOS

#### Recursos
- Documentación oficial de Apple
- Tutoriales WWDC recomendados (2019-2024)
- Herramientas de desarrollo y testing
- Comunidad y soporte

---

## 🏗️ Estructura del Proyecto

```
BudgetApp/
├── BudgetCore/                    # Framework compartido
│   ├── Models/                    # SwiftData models
│   │   ├── Category.swift
│   │   ├── BudgetEntry.swift
│   │   ├── Transaction.swift
│   │   ├── Settings.swift
│   │   └── User.swift            # 🆕 Modelo de usuario
│   ├── ViewModels/                # View models compartidos
│   │   ├── BudgetViewModel.swift
│   │   ├── TransactionViewModel.swift
│   │   └── DashboardViewModel.swift
│   ├── Services/                  # Lógica de negocio
│   │   ├── DataService.swift     # Actor-based CRUD
│   │   ├── CloudSyncService.swift
│   │   ├── CalculationService.swift
│   │   ├── AuthenticationService.swift  # 🆕 Multi-auth
│   │   ├── EncryptionService.swift      # 🆕 AES-256
│   │   ├── KeychainService.swift        # 🆕 Secure storage
│   │   └── SecurityManager.swift        # 🆕 App lock
│   ├── Views/                     # 🆕 Views compartidas
│   │   ├── Auth/
│   │   │   ├── WelcomeView.swift
│   │   │   ├── SignInView.swift
│   │   │   ├── BiometricSetupView.swift
│   │   │   └── LockedView.swift
│   │   └── Settings/
│   │       └── AccountSettingsView.swift
│   └── Utilities/                 # Helpers
│       ├── Extensions/
│       │   ├── String+Localization.swift
│       │   ├── Date+Extensions.swift
│       │   └── Decimal+Extensions.swift
│       ├── Formatters/
│       ├── Constants.swift
│       └── LanguageManager.swift  # 🆕 i18n manager
├── BudgetApp-iOS/                 # Target iOS/iPadOS
│   ├── Views/                     # SwiftUI views
│   ├── Info.plist                 # Configuración específica iOS
│   ├── BudgetApp-iOS.entitlements
│   └── PrivacyInfo.xcprivacy      # 🆕 Privacy manifest
├── BudgetApp-Mac/                 # Target macOS
│   ├── Views/                     # SwiftUI views optimizadas para Mac
│   ├── Info.plist                 # Configuración específica macOS
│   ├── BudgetApp-Mac.entitlements
│   └── PrivacyInfo.xcprivacy      # 🆕 Privacy manifest
└── Shared/
    ├── Assets.xcassets
    ├── Localizable.strings (en)   # 🆕 English strings
    └── Localizable.strings (es)   # 🆕 Spanish strings
```

---

## 📐 Navegación de Diagramas

El plan incluye **30 diagramas Mermaid** organizados por categoría. Aquí está la guía rápida:

### Diagramas de Arquitectura (4)
1. **Arquitectura General**: Vista de alto nivel del sistema
2. **Flujo MVVM**: Interacción View-ViewModel-Model
3. **Relaciones de Modelos**: Estructura de SwiftData
4. **Dependencias de Componentes**: Grafo de dependencias

### Diagramas de Flujo de Datos (5)
5. **Flujo de Datos General**: Desde UI hasta persistencia
6. **Flujo de Cálculos**: Pipeline de cálculos de presupuesto
7. **Sincronización CloudKit**: Upload/download/conflict resolution
8. **Resolución de Conflictos**: Estrategia de merge
9. **Timeline de Implementación**: Orden sugerido de desarrollo

### Diagramas de Seguridad (3)
10-12. **Clasificación de Datos, Encriptación, Acceso**: Sistema completo de seguridad

### Diagramas de Autenticación (3)
13-15. **Flujo de Inicio de Sesión, Métodos, Re-autenticación**: Sistema de auth multi-método

### Diagramas de Manejo de Errores (6)
16. **Clasificación de Errores**: Hub central de errores
17. **Errores de Red y CloudKit**: Manejo de conectividad
18. **Errores de Datos (SwiftData)**: Corrupción, constraints, rollback
19. **Tipos de Validación**: Catálogo de errores de usuario
20. **Feedback y Corrección**: UX de validación interactiva
21. **Recuperación y Logging**: Estrategias finales de manejo

### Diagramas de State Machine (3)
22. **Ciclo de Vida - Inicio**: Lanzamiento de la app
23. **Estados de Navegación**: Views y transiciones
24. **Background/Foreground**: Ciclo de vida del sistema

### Diagramas de Flujos de Usuario (6)
25. **Flujo de Usuario General**: Navegación principal
26. **Lanzamiento de App**: First-time vs returning user
27. **Añadir Transacción**: Flujo completo
28. **Cálculo de Presupuesto**: Pipeline de cálculos
29. **Sincronización de Datos**: Proceso de sync
30. **Flujo de Manejo de Errores**: Vista unificada

**💡 Tip**: Todos los diagramas son interactivos en GitHub y editores compatibles con Mermaid.

---

## 🚀 Quick Start

### Prerrequisitos

- macOS Sonoma 14.0+
- Xcode 15+
- Apple Developer Account (para deployment)
- Conocimientos de Swift y SwiftUI

### Paso 1: Crear el Proyecto

Sigue las instrucciones detalladas en [PLAN_REFACTORIZACION.md](./PLAN_REFACTORIZACION.md) sección "Pasos para Crear el Proyecto en Xcode".

### Paso 2: Implementar Modelos

Comienza con los modelos SwiftData básicos:
1. `Category.swift`
2. `BudgetEntry.swift`
3. `Transaction.swift`
4. `Settings.swift`
5. `User.swift` 🆕

### Paso 3: Core Services

Implementa la capa de lógica básica:
1. `DataService.swift` - Actor-based CRUD operations
2. `CalculationService.swift` - Budget calculations con caching
3. Utilities: Extensions, Constants, Formatters

### Paso 4: Seguridad y Autenticación 🆕

Implementa el sistema de seguridad:
1. `KeychainService.swift` - Secure storage
2. `EncryptionService.swift` - AES-256-GCM
3. `AuthenticationService.swift` - Multi-auth (Apple, Google, Biometric, Email)
4. `SecurityManager.swift` - App lock y protección
5. Privacy Manifest: `PrivacyInfo.xcprivacy`

### Paso 5: ViewModels

Implementa la lógica de presentación:
1. `BudgetViewModel.swift` - Budget logic
2. `TransactionViewModel.swift` - Transaction logic
3. `DashboardViewModel.swift` - Dashboard metrics

### Paso 6: Views de Autenticación 🆕

Construye las vistas de auth:
1. `WelcomeView.swift` - Onboarding
2. `SignInView.swift` - Login screen con múltiples opciones
3. `BiometricSetupView.swift` - Configurar Face ID/Touch ID
4. `LockedView.swift` - App lock screen
5. `AccountSettingsView.swift` - Gestión de cuenta

### Paso 7: Views Principales

Construye las vistas core:
1. iOS: `BudgetPlanningView.swift`, `TrackingListView.swift`, `DashboardView.swift`
2. macOS: Versiones optimizadas con sidebars y master-detail
3. `SettingsView.swift` con soporte multi-idioma

### Paso 8: Integrar Swift Charts

Implementa visualizaciones usando Swift Charts:
1. Monthly comparison chart
2. Expense breakdown chart
3. Savings progress chart
4. Annual comparison chart

### Paso 9: CloudKit Sync

Configura sincronización:
1. CloudKit container setup
2. `CloudSyncService.swift` con encriptación
3. Conflict resolution
4. Background sync
5. Offline mode

### Paso 10: Localización 🆕

Implementa soporte multi-idioma:
1. `Localizable.strings` (en)
2. `Localizable.strings` (es)
3. `LanguageManager.swift`
4. Localizar todos los strings de la UI

---

## 🎨 Principios de Diseño

### Liquid Glass / Glassmorphism

La aplicación usa el efecto "liquid glass" (glassmorphism) para una interfaz moderna y limpia:

```swift
// Ejemplo de card con glass effect
VStack {
    // Content
}
.background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 16))
.overlay(
    RoundedRectangle(cornerRadius: 16)
        .strokeBorder(.white.opacity(0.2), lineWidth: 1)
)
.shadow(color: .black.opacity(0.1), radius: 10, x: 0, y: 4)
```

**Tipos de Materials**:
- `.ultraThinMaterial` - Para overlays sutiles
- `.thinMaterial` - Para cards
- `.regularMaterial` - Para containers principales
- `.thickMaterial` - Para sidebars

### Colores Semánticos

```swift
// Usar colores semánticos que se adaptan a dark mode
.foregroundStyle(.primary)      // Texto principal
.foregroundStyle(.secondary)    // Texto secundario
.background(.background)        // Fondo principal

// Colores personalizados
Color.incomeGreen              // #93c47d
Color.expensesRed              // #ea9999
Color.savingsBlue              // #6fa8dc
```

### Spacing System

```swift
enum Spacing {
    static let xs: CGFloat = 4
    static let sm: CGFloat = 8
    static let md: CGFloat = 12
    static let regular: CGFloat = 16  // Default
    static let lg: CGFloat = 20
    static let xl: CGFloat = 24
}
```

---

## 📱 Features

### Core Features

- ✅ **Budget Planning**: Planificación mensual por categorías
- ✅ **Transaction Tracking**: Registro individual de transacciones
- ✅ **Dashboard**: Visualización con métricas y gráficos
- ✅ **iCloud Sync**: Sincronización automática entre dispositivos
- ✅ **Multi-Year**: Soporte para múltiples años
- ✅ **Custom Categories**: Categorías personalizables
- ✅ **Multi-idioma**: Inglés y Español con cambio en runtime
- ✅ **Smart Notifications**: Alertas de presupuesto, recordatorios y resúmenes automáticos

### Security Features 🆕

- ✅ **Sign in with Apple**: Login nativo de Apple
- ✅ **Google Sign-In**: Integración con Google
- ✅ **Biometric Auth**: Face ID / Touch ID / Optic ID
- ✅ **Email/Password**: Autenticación tradicional
- ✅ **Data Encryption**: AES-256-GCM para datos sensibles
- ✅ **Secure Storage**: Keychain para credentials
- ✅ **App Lock**: Auto-lock después de inactividad
- ✅ **Screen Protection**: Blur en background/multitasking
- ✅ **Account Deletion**: GDPR compliant

### Notification Features 🆕

- ✅ **Budget Alerts**: Notificaciones al alcanzar 75%, 90%, 100% del presupuesto
- ✅ **Transaction Reminders**: Recordatorios programables (diarios, semanales, mensuales)
- ✅ **Weekly Summary**: Resumen automático semanal de gastos
- ✅ **Monthly Summary**: Reporte completo al final de cada mes
- ✅ **Goal Achievements**: Celebración al alcanzar metas de ahorro
- ✅ **Rich Notifications**: Acciones directas (Ver Detalles, Añadir Transacción)
- ✅ **Notification Center**: Historial in-app de notificaciones
- ✅ **Smart Scheduling**: Basado en patrones de uso
- ✅ **Granular Settings**: Control total sobre qué notificaciones recibir

### Platform-Specific

**iOS/iPadOS**:
- Tab-based navigation (iPhone)
- Split view (iPad)
- Smart notifications con acciones
- Notification Center in-app
- Widgets (roadmap v1.1)
- Shortcuts integration (roadmap v1.1)
- Siri support (roadmap v1.1)
- Dark mode
- Face ID / Touch ID
- Haptic feedback

**macOS**:
- Sidebar navigation
- Toolbar actions
- Keyboard shortcuts
- Smart notifications (native macOS)
- Notification Center support
- Menu bar integration
- Multi-window support
- Export to CSV/PDF
- Touch ID (Apple Silicon)
- Notarization compliant

---

## 🧪 Testing

### Unit Tests

```swift
@testable import BudgetCore
import XCTest

class BudgetViewModelTests: XCTestCase {
    func testAddCategory() async throws {
        // Test implementation
    }
}
```

### UI Tests

```swift
class BudgetAppUITests: XCTestCase {
    func testNavigationFlow() {
        // UI test implementation
    }
}
```

### Ejecutar Tests

```bash
# Unit tests
⌘ + U

# UI tests
⌘ + U (con UI test target seleccionado)

# Via terminal
xcodebuild test -project BudgetApp.xcodeproj -scheme BudgetApp
```

---

## 🔐 Privacidad y Seguridad

### Datos del Usuario

- **Almacenamiento Local**: SwiftData en el dispositivo con encriptación AES-256
- **iCloud Sync**: CloudKit private database (datos encriptados en tránsito y en reposo)
- **Encriptación**: 
  - Datos sensibles: AES-256-GCM (montos, transacciones, notas)
  - Datos normales: Sin encriptar (configuración, preferencias UI)
- **Keychain**: Almacenamiento seguro de:
  - Keys de encriptación
  - Tokens de autenticación
  - Credentials de usuario
  - Protegido por Secure Enclave
- **No tracking**: No recolectamos datos de uso personal
- **No third-party analytics**: Sin servicios externos de analytics
- **Account Deletion**: Eliminación completa de datos del usuario (GDPR)

### Defense in Depth (5 Capas)

1. **Capa 1**: Biometric Authentication (Face ID / Touch ID / Optic ID)
2. **Capa 2**: Keychain con Secure Enclave
3. **Capa 3**: Encriptación AES-256-GCM
4. **Capa 4**: CloudKit Private Database
5. **Capa 5**: App Sandbox & Code Signing

### Métodos de Autenticación

- **Sign in with Apple**: 
  - Autenticación nativa de Apple
  - Email privado opcional
  - Verificación en 2 pasos automática
- **Google Sign-In**:
  - OAuth 2.0
  - Tokens seguros
  - Refresh automático
- **Biometric (Face ID / Touch ID)**:
  - LocalAuthentication framework
  - Fallback a password
  - Re-autenticación para acciones críticas
- **Email/Password**:
  - Password hashing seguro
  - Validación de fortaleza
  - Recuperación de contraseña

### Privacy Manifest

Incluido en `PrivacyInfo.xcprivacy`:
- **Tipo de datos**: Financial Information
- **Propósito**: App Functionality
- **Linked to User**: Yes (para sincronización)
- **Used for Tracking**: No
- **APIs requeridas**:
  - UserDefaults (settings)
  - File timestamp (sync)
- **Third-party SDKs**: GoogleSignIn (opcional, solo si usuario lo elige)

### Permisos Requeridos

**iOS**:
- `NSFaceIDUsageDescription`: "Usar Face ID para acceso seguro a tu información financiera"
- `NSUserTrackingUsageDescription`: "No rastreamos tu actividad"
- iCloud Capability: Sincronización entre dispositivos
- Sign in with Apple Capability: Autenticación

**macOS**:
- Camera (para Face ID en Macs compatibles)
- iCloud Capability
- App Sandbox con acceso a:
  - User-selected files (export)
  - Network (CloudKit)
  - Keychain

### Seguridad Adicional

- **App Lock**: Bloqueo automático después de inactividad (configurable: 1, 5, 15 min)
- **Screen Capture Protection**: Blur automático en multitasking y capturas
- **Secure Text Entry**: Para campos de password
- **Clipboard Security**: Limpieza automática de datos sensibles
- **Data Export**: Encriptado opcional para backups

---

## 📈 Roadmap

### Versión 1.0 (Lanzamiento Inicial)
- [x] Budget planning
- [x] Transaction tracking
- [x] Dashboard con charts
- [x] iCloud sync
- [x] iOS, iPadOS, macOS apps
- [x] Sistema completo de notificaciones
- [x] Autenticación multi-método
- [x] Encriptación de datos sensibles
- [x] Soporte multi-idioma (EN/ES)

### Versión 1.1 (Q1 2025)
- [ ] Widgets para iOS/macOS
- [ ] Siri Shortcuts
- [ ] Exportación a PDF
- [ ] Importación desde CSV
- [ ] Notificaciones inteligentes basadas en ML

### Versión 1.2 (Q2 2025)
- [ ] Múltiples presupuestos
- [ ] Presupuestos compartidos (familia)
- [ ] Reportes avanzados
- [ ] Proyecciones con ML
- [ ] Apple Watch companion app

### Versión 2.0 (Q3 2025)
- [ ] Integración bancaria (Plaid)
- [ ] Categorización automática con ML
- [ ] Metas de ahorro
- [ ] Recordatorios inteligentes
- [ ] Modo offline completo

---

## 🛠️ Tech Stack

### Core
- **Language**: Swift 5.9+
- **UI Framework**: SwiftUI (iOS 17+, macOS 14+)
- **Data**: SwiftData (with encryption)
- **Sync**: CloudKit (Private Database)
- **Charts**: Swift Charts
- **Notifications**: UserNotifications framework
- **Architecture**: MVVM + Observation Framework
- **Concurrency**: async/await + Actor model

### Security & Authentication
- **Authentication**: 
  - AuthenticationServices (Sign in with Apple)
  - GoogleSignIn SDK 7.0+
  - LocalAuthentication (Face ID / Touch ID)
- **Encryption**: CryptoKit (AES-256-GCM)
- **Secure Storage**: Security.framework (Keychain)
- **Privacy**: PrivacyInfo.xcprivacy manifest

### Localization
- **i18n Framework**: Foundation Localization
- **Supported Languages**: English, Spanish
- **Dynamic Language Switching**: Runtime language change

### Tools
- **IDE**: Xcode 15+
- **Version Control**: Git
- **CI/CD**: Fastlane (opcional)
- **Testing**: XCTest (Unit & UI)
- **Analytics**: App Store Connect Analytics (privacy-first)
- **Dependencies**: 
  - GoogleSignIn (SPM) - opcional
  - Sin otras dependencias externas

### Platform Requirements
- **iOS**: 17.0+
- **iPadOS**: 17.0+
- **macOS**: 14.0+
- **Xcode**: 15.0+
- **Swift**: 5.9+

---

## 📝 Convenciones de Código

### Naming

```swift
// Types: UpperCamelCase
class BudgetViewModel { }
struct Category { }
enum TransactionType { }

// Properties y funciones: lowerCamelCase
var totalIncome: Decimal
func calculateBalance() -> Decimal

// Constants: lowerCamelCase
let maximumCategories = 50

// Enums: lowerCamelCase para casos
enum Period {
    case totalYear
    case quarter(Int)
    case month(Int)
}
```

### Comentarios

```swift
/// Calcula el balance total para un mes específico
/// - Parameters:
///   - month: Mes (1-12)
///   - year: Año
/// - Returns: Balance en Decimal
func balanceForMonth(_ month: Int, year: Int) -> Decimal {
    // Implementation
}
```

### SwiftUI Views

```swift
// Separar en computed properties para mejor legibilidad
struct ContentView: View {
    var body: some View {
        VStack {
            headerView
            contentView
            footerView
        }
    }
    
    private var headerView: some View {
        // Header implementation
    }
    
    private var contentView: some View {
        // Content implementation
    }
    
    private var footerView: some View {
        // Footer implementation
    }
}
```

---

## 🐛 Troubleshooting

### Problema: "No such module 'BudgetCore'"
**Solución**: 
1. Clean build folder (⌘⇧K)
2. Verificar que BudgetCore esté en Build Phases → Dependencies
3. Rebuild

### Problema: CloudKit no sincroniza
**Solución**:
1. Verificar iCloud en Settings
2. Verificar capabilities en Xcode
3. Verificar container name
4. Logout/login de iCloud

### Problema: SwiftData no persiste datos
**Solución**:
1. Verificar ModelContainer configuration
2. Verificar que models tengan @Model macro
3. Verificar que ModelContext se pasa correctamente

---

## 📞 Soporte

### Documentación
- Ver archivos en esta carpeta `IOS_App/`
- [Apple Developer Documentation](https://developer.apple.com/documentation/)
- [Swift Forums](https://forums.swift.org/)

### Contacto
- Email: support@tudominio.com
- Website: https://tudominio.com
- Twitter: @budgetapp

---

## 📄 Licencia

Copyright © 2024 Andrés Celis. Todos los derechos reservados.

Este proyecto es propietario. No distribuir sin permiso.

---

## 🙏 Agradecimientos

- Apple por las increíbles herramientas de desarrollo
- Comunidad de Swift por el apoyo
- Beta testers por el feedback

---

## 📊 Estadísticas del Plan

- **Total de líneas**: 13,300+
- **Diagramas Mermaid**: 31 (arquitectura, flujos, seguridad, errores, estados, notificaciones)
- **Modelos SwiftData**: 5 (Category, BudgetEntry, Transaction, Settings, User)
- **Services**: 8 (Data, CloudSync, Calculation, Authentication, Encryption, Keychain, Security, Notification)
- **ViewModels**: 3 principales + adicionales para autenticación
- **Views**: 17+ views compartidas y específicas por plataforma (inc. NotificationCenter, NotificationSettings)
- **Idiomas soportados**: 2 (Inglés, Español)
- **Métodos de autenticación**: 4 (Apple, Google, Biometric, Email/Password)
- **Tipos de notificaciones**: 5 (Budget Alerts, Reminders, Weekly/Monthly Summary, Goals)
- **Capas de seguridad**: 5 (Defense in Depth)
- **Conceptos Swift/SwiftUI avanzados**: 50+ conceptos explicados en profundidad
- **Ejemplos de código avanzado**: 100+ ejemplos inline con explicaciones
- **Secciones especializadas**: 5 (Charts, Widgets, Testing, Accessibility, Profiling)

---

**Última actualización**: Noviembre 15, 2024  
**Versión del Plan**: 3.0 (Complete, Enhanced & Advanced)  
**Estado**: ✅ Ready for Implementation  
**Cumplimiento**: ✅ 100% Apple Guidelines & Requirements

**Mejoras en Versión 3.0 (Noviembre 15, 2024)**:
- ✅ **50+ Conceptos Avanzados de Swift y SwiftUI** integrados inline en el paso a paso
- ✅ **Sección de Conceptos Fundamentales Expandida**: Memory Management, Layout System, Animation Architecture, Navigation, Rendering Pipeline, Instruments, Accessibility (líneas 5731-7771)
- ✅ **Conceptos Inline en Modelos**: @Model internals, migrations, relationships, performance, CloudKit, ModelActor (líneas 8040-8580)
- ✅ **Conceptos Inline en Servicios**: Actor isolation, structured concurrency, error handling, caching strategies (líneas 8860-9399)
- ✅ **Conceptos Inline en Utilities**: Property wrappers, result builders, protocols, generics, KeyPaths (líneas 9487-10017)
- ✅ **Conceptos Inline en ViewModels**: @Observable deep dive, @MainActor, Combine, memory management, state machines (líneas 10307-10905)
- ✅ **5 Secciones Especializadas Nuevas**:
  - Swift Charts Avanzado (6 tipos de charts, interaction, custom scales)
  - Widgets y App Extensions (WidgetKit, Live Activities, Lock Screen)
  - Testing Avanzado (async testing, SwiftData testing, UI testing, snapshots)
  - Accessibility Deep Dive (implementación específica para Budget App)
  - Memory & Performance Profiling (detección de leaks, optimización de launch)
- ✅ **100+ Ejemplos de Código** con explicaciones profundas y edge cases
- ✅ **Referencias WWDC**: 20+ sesiones citadas con contexto
- ✅ **Nivel Avanzado**: Conceptos de production-ready, optimización, y best practices

**Mejoras Previas (Versión 2.0)**:
- ✅ 31 diagramas Mermaid optimizados para visualización
- ✅ Sistema completo de autenticación y seguridad
- ✅ Sistema completo de notificaciones (5 tipos + centro de notificaciones)
- ✅ Soporte multi-idioma (Inglés/Español)
- ✅ Cumplimiento completo con requerimientos de Apple
- ✅ Privacy manifest y permisos documentados
- ✅ Encriptación AES-256 para datos sensibles
- ✅ 6 diagramas de manejo de errores detallados
- ✅ 3 diagramas de state machine del app
- ✅ Guía completa de deployment a App Store
- ✅ NotificationService con rich actions y scheduling inteligente


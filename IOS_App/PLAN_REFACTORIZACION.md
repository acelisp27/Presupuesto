# Plan de Refactorización: App Nativa de Presupuesto Swift/SwiftUI

## Arquitectura General

### Targets de la App
- **BudgetApp-iOS**: App optimizada para iPhone/iPad (iOS 17+)
- **BudgetApp-Mac**: App optimizada para macOS (macOS 14+)
- **BudgetCore**: Framework compartido con modelos, lógica de negocio y utilidades

### Stack Tecnológico
- **UI**: SwiftUI con diseño adaptativo
- **Persistencia**: SwiftData (reemplaza Core Data)
- **Sync**: CloudKit para sincronización entre dispositivos
- **Gráficos**: Swift Charts (nativo)
- **Arquitectura**: MVVM con Observation framework

### Diagrama de Arquitectura General

```mermaid
graph TB
    subgraph Devices["Dispositivos del Usuario"]
        iOS["BudgetApp-iOS (iPhone/iPad - iOS 17+)"]
        macOS["BudgetApp-Mac (macOS 14+)"]
    end
    
    subgraph Core["BudgetCore Framework"]
        Models["Models (SwiftData)"]
        ViewModels["ViewModels (@Observable)"]
        Services["Services (DataService, CalculationService)"]
        Utilities["Utilities (Extensions, Formatters)"]
    end
    
    subgraph Persistence["Capa de Persistencia"]
        SwiftData[("SwiftData (SQLite)")]
        CloudKit[("CloudKit (Private Database)")]
    end
    
    subgraph UILayer["UI Layer"]
        iOSViews["iOS Views (TabView, Lists, Forms)"]
        macViews["macOS Views (Split Views, Grids, Toolbars)"]
    end
    
    iOS --> iOSViews
    macOS --> macViews
    
    iOSViews --> ViewModels
    macViews --> ViewModels
    
    ViewModels --> Services
    Services --> Models
    Services --> Utilities
    
    Models --> SwiftData
    SwiftData <--> CloudKit
    
    CloudKit -.Sync.-> iOS
    CloudKit -.Sync.-> macOS
    
    style iOS fill:#007AFF,color:#fff
    style macOS fill:#007AFF,color:#fff
    style Models fill:#34C759,color:#fff
    style ViewModels fill:#34C759,color:#fff
    style Services fill:#34C759,color:#fff
    style SwiftData fill:#FF9500,color:#fff
    style CloudKit fill:#5AC8FA,color:#fff
```

### Diagrama de Flujo MVVM

```mermaid
graph LR
    subgraph "View Layer"
        V1[BudgetPlanningView]
        V2[TrackingListView]
        V3[DashboardView]
    end
    
    subgraph "ViewModel Layer"
        VM1["BudgetViewModel (@Observable)"]
        VM2["TransactionViewModel (@Observable)"]
        VM3["DashboardViewModel (@Observable)"]
    end
    
    subgraph "Service Layer"
        DS["DataService (Actor)"]
        CS[CalculationService]
        CKS[CloudSyncService]
    end
    
    subgraph "Model Layer"
        M1[(Category)]
        M2[(BudgetEntry)]
        M3[(Transaction)]
        M4[(Settings)]
    end
    
    V1 -->|User Actions| VM1
    V2 -->|User Actions| VM2
    V3 -->|User Actions| VM3
    
    VM1 -->|State Updates| V1
    VM2 -->|State Updates| V2
    VM3 -->|State Updates| V3
    
    VM1 -->|Fetch/Update| DS
    VM2 -->|Fetch/Update| DS
    VM3 -->|Fetch/Update| DS
    
    VM1 --> CS
    VM2 --> CS
    VM3 --> CS
    
    DS -->|CRUD| M1
    DS -->|CRUD| M2
    DS -->|CRUD| M3
    DS -->|CRUD| M4
    
    M1 -.Sync.-> CKS
    M2 -.Sync.-> CKS
    M3 -.Sync.-> CKS
    M4 -.Sync.-> CKS
    
    style V1 fill:#5AC8FA,color:#fff
    style V2 fill:#5AC8FA,color:#fff
    style V3 fill:#5AC8FA,color:#fff
    style VM1 fill:#007AFF,color:#fff
    style VM2 fill:#007AFF,color:#fff
    style VM3 fill:#007AFF,color:#fff
    style DS fill:#34C759,color:#fff
    style CS fill:#34C759,color:#fff
    style CKS fill:#FF9500,color:#fff
```

---

## Pasos para Crear el Proyecto en Xcode

### 1. Crear el Proyecto Base (iOS App)

1. Abrir Xcode 15+ (requiere macOS Sonoma 14.0+)
2. **File** → **New** → **Project**
3. Seleccionar **iOS** → **App**
4. Configurar:
   - **Product Name**: `BudgetApp`
   - **Team**: Tu Apple Developer Team
   - **Organization Identifier**: `com.tudominio`
   - **Bundle Identifier**: `com.tudominio.BudgetApp` (se genera automáticamente)
   - **Interface**: SwiftUI
   - **Storage**: SwiftData
   - **Language**: Swift
   - **Include Tests**: ✓ (marcar)
5. Click **Next** y seleccionar ubicación: `/Users/andrescelis/Library/Mobile Documents/com~apple~CloudDocs/Presupuesto/BudgetApp`
6. Click **Create**

### 2. Agregar Target para macOS

1. En el Project Navigator, seleccionar el proyecto `BudgetApp`
2. En la parte inferior de la lista de targets, click en el botón **+** (Add Target)
3. Seleccionar **macOS** → **App**
4. Configurar:
   - **Product Name**: `BudgetApp-Mac`
   - **Interface**: SwiftUI
   - **Language**: Swift
   - **Include Tests**: ✓
5. Click **Finish**
6. En el diálogo "Activate scheme?", click **Activate**

### 3. Crear Framework Compartido (BudgetCore)

1. Click en **+** (Add Target) nuevamente
2. Seleccionar **iOS** → **Framework**
3. Configurar:
   - **Product Name**: `BudgetCore`
   - **Language**: Swift
   - **Include Tests**: ✓
4. Click **Finish**

### 4. Configurar Multi-Platform para BudgetCore

1. Seleccionar el target `BudgetCore` en la lista de targets
2. En **General** → **Supported Destinations**, agregar:
   - Click en **+** (bajo Supported Destinations)
   - Seleccionar **macOS** del dropdown
3. En **Build Settings**:
   - Buscar "Supported Platforms"
   - Verificar que incluya: iOS, iPadOS, macOS

### 5. Organizar Estructura de Carpetas

En el Project Navigator:

1. **Crear grupo BudgetCore**:
   - Right-click en la carpeta BudgetCore
   - **New Group** → `Models`
   - **New Group** → `ViewModels`
   - **New Group** → `Services`
   - **New Group** → `Utilities`
   - Dentro de Utilities: `Extensions`, `Formatters`

2. **Crear grupo BudgetApp-iOS** (renombrar el existente):
   - Right-click en la carpeta BudgetApp
   - **Rename** → `BudgetApp-iOS`
   - Dentro crear: `Views`, `Views/Budget`, `Views/Tracking`, `Views/Dashboard`, `Views/Settings`

3. **Crear grupo BudgetApp-Mac**:
   - Right-click en BudgetApp-Mac
   - Dentro crear: `Views`, `Views/Budget`, `Views/Tracking`, `Views/Dashboard`, `Views/Settings`

4. **Crear grupo Shared**:
   - Right-click en el proyecto raíz
   - **New Group** → `Shared`
   - Mover `Assets.xcassets` aquí

### 6. Configurar Target Dependencies

**Para BudgetApp (iOS)**:
1. Seleccionar target `BudgetApp`
2. **General** → **Frameworks, Libraries, and Embedded Content**
3. Click **+** → Seleccionar `BudgetCore.framework` → **Add**
4. Verificar que esté en **Embed & Sign**

**Para BudgetApp-Mac**:
1. Seleccionar target `BudgetApp-Mac`
2. **General** → **Frameworks, Libraries, and Embedded Content**
3. Click **+** → Seleccionar `BudgetCore.framework` → **Add**
4. Verificar que esté en **Embed & Sign**

### 7. Configurar CloudKit Capabilities

**Para BudgetApp (iOS)**:
1. Seleccionar target `BudgetApp`
2. **Signing & Capabilities** tab
3. Click **+ Capability**
4. Agregar **iCloud**
5. Marcar **CloudKit**
6. Click en el **+** bajo Containers
7. Nombre: `iCloud.com.tudominio.BudgetApp`

**Para BudgetApp-Mac**:
1. Repetir los mismos pasos para el target `BudgetApp-Mac`
2. Usar el **mismo container**: `iCloud.com.tudominio.BudgetApp`

### 8. Configurar Build Settings Importantes

**Para todos los targets**:
1. **Build Settings** → Buscar "iOS Deployment Target"
   - iOS: **17.0** (mínimo para SwiftData + Swift Charts completo)
   - macOS: **14.0** (macOS Sonoma)

2. **Build Settings** → "Swift Language Version"
   - Verificar: **Swift 5**

3. **Build Settings** → "Enable Strict Concurrency Checking"
   - Configurar: **Complete** (para mejor async/await)

### 9. Configurar Schemes

1. **Product** → **Scheme** → **Manage Schemes**
2. Verificar que existan estos schemes:
   - `BudgetApp` (iOS/iPadOS)
   - `BudgetApp-Mac` (macOS)
   - `BudgetCore` (framework)
3. Marcar **Shared** para los schemes de apps (para versionamiento)

### 10. Configurar Assets y Resources

1. En `Shared/Assets.xcassets`:
   - Agregar **Color Set** → `IncomeColor` (verde #93c47d)
   - Agregar **Color Set** → `ExpensesColor` (rosa #ea9999)
   - Agregar **Color Set** → `SavingsColor` (azul #6fa8dc)
   - Agregar App Icons para iOS y macOS

2. Configurar Asset Catalog:
   - Seleccionar `Assets.xcassets`
   - **Attributes Inspector** → Devices: Universal
   - Appearances: Any, Light, Dark (para dark mode)

### 11. Configurar Info.plist

Para iOS (ya está configurado mayormente):
- `CFBundleDisplayName`: Budget Planner
- `UILaunchScreen`: (configuración del launch screen)

Para macOS:
- `LSMinimumSystemVersion`: 14.0

### 12. Configurar Entitlements

Los archivos `.entitlements` se crean automáticamente con CloudKit. Verificar que contengan:

**BudgetApp.entitlements** (iOS):
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services` (CloudKit)
- `com.apple.developer.ubiquity-kvstore-identifier`

**BudgetApp-Mac.entitlements**:
- Mismas configuraciones

### 13. Crear Archivos Iniciales Compartidos

**BudgetCore/Utilities/Constants.swift**:
- Colores por defecto
- Categorías predefinidas
- Formatos de moneda
- Shared entre iOS y macOS

**BudgetCore/Models/ModelContainer+Shared.swift**:
- Configuración compartida del SwiftData ModelContainer
- Schema y configuración de CloudKit sync

### 14. Verificar Compilación

1. Seleccionar scheme `BudgetApp`
2. Seleccionar destino: **iPhone 15 Pro** (simulador)
3. **Product** → **Build** (⌘B)
4. Verificar que compile sin errores

5. Seleccionar scheme `BudgetApp-Mac`
6. Seleccionar destino: **My Mac**
7. **Product** → **Build** (⌘B)
8. Verificar que compile sin errores

### 15. Configurar Git

Si no está en Git aún:

```bash
cd BudgetApp
git init
git add .
git commit -m "Initial Xcode project setup: iOS, macOS targets + BudgetCore"
```

Agregar al repositorio existente:

```bash
cd /Users/andrescelis/Library/Mobile\ Documents/com~apple~CloudDocs/Presupuesto
git add BudgetApp/
git commit -m "Add native Swift/SwiftUI app structure"
```

### Troubleshooting Común

**Error: "No such module 'BudgetCore'"**
- Verificar que BudgetCore esté en Build Phases → Dependencies
- Clean build folder (⌘⇧K) y rebuild

**Error de signing**
- Verificar Team en Signing & Capabilities
- Usar "Automatically manage signing"

**CloudKit no aparece**
- Verificar que tienes Apple Developer account
- El container puede tardar unos minutos en crearse en CloudKit Dashboard

---

## Estructura del Proyecto

```
BudgetApp/
├── BudgetCore/                    # Framework compartido
│   ├── Models/                    # SwiftData models
│   │   ├── Category.swift
│   │   ├── BudgetEntry.swift
│   │   ├── Transaction.swift
│   │   └── Settings.swift
│   ├── ViewModels/                # View models compartidos
│   │   ├── BudgetViewModel.swift
│   │   ├── TransactionViewModel.swift
│   │   └── DashboardViewModel.swift
│   ├── Services/                  # Lógica de negocio
│   │   ├── DataService.swift
│   │   ├── CloudSyncService.swift
│   │   └── CalculationService.swift
│   └── Utilities/                 # Helpers
│       ├── Extensions/
│       ├── Formatters/
│       └── Constants.swift
├── BudgetApp-iOS/                 # Target iOS/iPadOS
│   ├── Views/
│   │   ├── Budget/
│   │   │   ├── BudgetPlanningView.swift
│   │   │   ├── MonthlyGridView.swift
│   │   │   └── CategoryRowView.swift
│   │   ├── Tracking/
│   │   │   ├── TrackingListView.swift
│   │   │   ├── TransactionFormView.swift
│   │   │   └── TransactionDetailView.swift
│   │   ├── Dashboard/
│   │   │   ├── DashboardView.swift
│   │   │   ├── MetricsCardsView.swift
│   │   │   └── ChartsView.swift
│   │   ├── Settings/
│   │   │   ├── SettingsView.swift
│   │   │   └── CategoryManagementView.swift
│   │   └── ContentView.swift
│   └── BudgetApp_iOS.swift        # App entry point
├── BudgetApp-Mac/                 # Target macOS
│   ├── Views/
│   │   ├── Budget/
│   │   │   ├── BudgetPlanningView.swift
│   │   │   ├── SpreadsheetGridView.swift
│   │   │   └── SidebarView.swift
│   │   ├── Tracking/
│   │   │   ├── TrackingMasterDetailView.swift
│   │   │   └── TransactionEditorView.swift
│   │   ├── Dashboard/
│   │   │   ├── DashboardView.swift
│   │   │   └── ChartsGridView.swift
│   │   ├── Settings/
│   │   │   └── SettingsView.swift
│   │   └── ContentView.swift
│   └── BudgetApp_Mac.swift        # App entry point
└── Shared/
    └── Assets.xcassets
```

---

## Modelos SwiftData

### Diagrama de Relaciones entre Modelos

```mermaid
erDiagram
    CATEGORY ||--o{ BUDGET_ENTRY : "has many"
    CATEGORY ||--o{ TRANSACTION : "has many"
    BUDGET_ENTRY }o--|| CATEGORY : "belongs to"
    TRANSACTION }o--|| CATEGORY : "belongs to"
    SETTINGS ||--|| SETTINGS : "singleton"
    
    CATEGORY {
        UUID id PK
        String name
        CategoryType type
        String colorHex
        Int order
        Bool isDefault
        Date createdAt
    }
    
    BUDGET_ENTRY {
        UUID id PK
        UUID categoryId FK
        Int year
        Int month
        Decimal plannedAmount
        Decimal actualAmount
        String notes
        Date createdAt
        Date modifiedAt
    }
    
    TRANSACTION {
        UUID id PK
        UUID categoryId FK
        Date date
        Decimal amount
        String details
        TransactionType type
        Date effectiveDate
        Date createdAt
    }
    
    SETTINGS {
        UUID id PK
        Int currentYear
        String currency
        String currencySymbol
        Decimal startingBalance
        JSON defaultCategories
        Date lastSyncDate
    }
```

### Diagrama de Flujo de Datos

```mermaid
sequenceDiagram
    participant U as User
    participant V as View
    participant VM as ViewModel
    participant DS as DataService
    participant SD as SwiftData
    participant CK as CloudKit
    
    U->>V: Agrega Transacción
    V->>VM: addTransaction()
    VM->>DS: addTransaction()
    DS->>SD: Insert + Save
    SD->>SD: Store en SQLite
    
    alt iCloud Sync Enabled
        SD-->>CK: Sync Record
        CK-->>CK: Store en Private DB
    end
    
    DS-->>VM: Success
    VM->>VM: Update State
    VM-->>V: Notify Change
    V-->>U: UI Actualizada
    
    Note over SD,CK: Background Sync
    CK->>SD: Remote Changes
    SD->>DS: Notify Update
    DS->>VM: Fetch New Data
    VM->>V: Update UI
```

### 1. Category Model
Representa categorías de Income, Expenses, Savings

```swift
import Foundation
import SwiftData

enum CategoryType: String, Codable {
    case income
    case expenses
    case savings
}

@Model
class Category {
    @Attribute(.unique) var id: UUID
    var name: String
    var type: CategoryType
    var colorHex: String
    var order: Int
    var isDefault: Bool
    var createdAt: Date
    
    @Relationship(deleteRule: .cascade) var budgetEntries: [BudgetEntry]
    @Relationship(deleteRule: .cascade) var transactions: [Transaction]
    
    init(
        id: UUID = UUID(),
        name: String,
        type: CategoryType,
        colorHex: String,
        order: Int = 0,
        isDefault: Bool = false
    ) {
        self.id = id
        self.name = name
        self.type = type
        self.colorHex = colorHex
        self.order = order
        self.isDefault = isDefault
        self.createdAt = Date()
    }
}
```

### 2. BudgetEntry Model
Valores mensuales planificados por categoría

```swift
import Foundation
import SwiftData

@Model
class BudgetEntry {
    @Attribute(.unique) var id: UUID
    var category: Category?
    var year: Int
    var month: Int // 1-12
    var plannedAmount: Decimal
    var actualAmount: Decimal // calculado desde transactions
    var notes: String?
    var createdAt: Date
    var modifiedAt: Date
    
    init(
        id: UUID = UUID(),
        category: Category? = nil,
        year: Int,
        month: Int,
        plannedAmount: Decimal = 0,
        actualAmount: Decimal = 0,
        notes: String? = nil
    ) {
        self.id = id
        self.category = category
        self.year = year
        self.month = month
        self.plannedAmount = plannedAmount
        self.actualAmount = actualAmount
        self.notes = notes
        self.createdAt = Date()
        self.modifiedAt = Date()
    }
}
```

### 3. Transaction Model
Transacciones individuales (tracking)

```swift
import Foundation
import SwiftData

enum TransactionType: String, Codable {
    case income
    case expense
    case saving
}

@Model
class Transaction {
    @Attribute(.unique) var id: UUID
    var date: Date
    var category: Category?
    var amount: Decimal
    var details: String
    var type: TransactionType
    var effectiveDate: Date
    var createdAt: Date
    
    init(
        id: UUID = UUID(),
        date: Date,
        category: Category? = nil,
        amount: Decimal,
        details: String = "",
        type: TransactionType
    ) {
        self.id = id
        self.date = date
        self.category = category
        self.amount = amount
        self.details = details
        self.type = type
        self.effectiveDate = Date()
        self.createdAt = Date()
    }
}
```

### 4. Settings Model
Configuración global

```swift
import Foundation
import SwiftData

@Model
class Settings {
    @Attribute(.unique) var id: UUID
    var currentYear: Int
    var currency: String
    var currencySymbol: String
    var startingBalance: Decimal
    var defaultCategories: [String: [String]]
    var lastSyncDate: Date?
    
    init(
        id: UUID = UUID(),
        currentYear: Int = Calendar.current.component(.year, from: Date()),
        currency: String = "USD",
        currencySymbol: String = "$",
        startingBalance: Decimal = 0
    ) {
        self.id = id
        self.currentYear = currentYear
        self.currency = currency
        self.currencySymbol = currencySymbol
        self.startingBalance = startingBalance
        self.defaultCategories = [
            "income": ["Employment (Net)", "Dividends", "Bonuses", "Freelance", "Investments"],
            "expenses": ["Housing", "Utilities", "Groceries", "Transportation", "Entertainment"],
            "savings": ["Emergency Fund", "Stock Portfolio", "Retirement Fund", "Real Estate", "Crypto"]
        ]
        self.lastSyncDate = nil
    }
}
```

### 5. User Model (Autenticación y Seguridad)

```swift
import Foundation
import SwiftData
import AuthenticationServices

enum AuthMethod: String, Codable {
    case appleID
    case google
    case emailPassword
    case biometric
    case localOnly
}

@Model
class User {
    @Attribute(.unique) var id: UUID
    var email: String?
    var displayName: String
    var authMethod: AuthMethod
    var appleUserID: String?
    var googleUserID: String?
    
    // Security
    var biometricEnabled: Bool
    var requireAuthOnLaunch: Bool
    var lastLoginDate: Date
    var createdAt: Date
    
    // Privacy
    var analyticsEnabled: Bool
    var crashReportingEnabled: Bool
    
    // Relationship
    @Relationship(deleteRule: .cascade) var settings: Settings?
    
    init(
        id: UUID = UUID(),
        email: String? = nil,
        displayName: String,
        authMethod: AuthMethod,
        biometricEnabled: Bool = true,
        requireAuthOnLaunch: Bool = true
    ) {
        self.id = id
        self.email = email
        self.displayName = displayName
        self.authMethod = authMethod
        self.biometricEnabled = biometricEnabled
        self.requireAuthOnLaunch = requireAuthOnLaunch
        self.lastLoginDate = Date()
        self.createdAt = Date()
        self.analyticsEnabled = false
        self.crashReportingEnabled = true
    }
}
```

---

## Seguridad y Autenticación

Esta sección detalla el sistema completo de seguridad para proteger datos financieros sensibles.

### Diagramas de Flujo de Autenticación

Para mejor legibilidad, el flujo de autenticación se divide en 3 diagramas:

#### 1. Flujo de Inicio de Sesión (Primera Vez vs Usuario Existente)

```mermaid
flowchart TD
    Start([Usuario abre App]) --> CheckUser{Usuario existe?}
    
    CheckUser -->|No| Welcome[Mostrar Welcome Screen]
    CheckUser -->|Sí| CheckAuth{Auth requerida?}
    
    Welcome --> UserChoice{Elección del usuario}
    
    UserChoice -->|Skip| LocalMode[Modo Local Sin Cuenta]
    UserChoice -->|Sign In| ShowMethods[Ver Métodos de Auth]
    
    LocalMode --> SaveLocal[Guardar User Local]
    SaveLocal --> AppReady
    
    ShowMethods --> ChooseMethod[Elegir: Apple / Google / Email / Biometric]
    ChooseMethod --> SeeMethodsFlow["Ver Diagrama 2: Métodos de Autenticación"]
    
    CheckAuth -->|No| AppReady[Mostrar App]
    CheckAuth -->|Sí| SeeReauthFlow["Ver Diagrama 3: Re-Autenticación"]
    
    style Start fill:#5AC8FA,color:#fff
    style AppReady fill:#34C759,color:#fff
    style SeeMethodsFlow fill:#FF9500,color:#fff
    style SeeReauthFlow fill:#FF9500,color:#fff
```

#### 2. Métodos de Autenticación (Registro Inicial)

```mermaid
flowchart TD
    Start([Usuario elige método]) --> Methods{Método seleccionado}
    
    Methods -->|Apple| AppleAuth[Sign in with Apple]
    Methods -->|Google| GoogleAuth[Sign in with Google]
    Methods -->|Email| EmailAuth[Email/Password]
    Methods -->|Biometric| BiometricOnly[Solo Biométrico]
    
    AppleAuth --> AppleSteps["ASAuthorizationController → Credential → Verificar"]
    AppleSteps --> AppleSuccess{Success?}
    AppleSuccess -->|Sí| SaveApple[Guardar en Keychain]
    AppleSuccess -->|No| ErrorApple[Mostrar Error]
    ErrorApple --> Retry[Retry o Skip]
    Retry --> Start
    
    GoogleAuth --> GoogleSteps["GIDSignIn → Token → Verificar"]
    GoogleSteps --> GoogleSuccess{Success?}
    GoogleSuccess -->|Sí| SaveGoogle[Guardar en Keychain]
    GoogleSuccess -->|No| ErrorGoogle[Mostrar Error]
    ErrorGoogle --> Retry
    
    EmailAuth --> EmailForm[Formulario Email/Password]
    EmailForm --> ValidateEmail{Formato válido?}
    ValidateEmail -->|No| ShowError[Mostrar Error Inline]
    ShowError --> EmailForm
    ValidateEmail -->|Sí| HashPass[Hash Password]
    HashPass --> SaveEmail[Guardar en Keychain]
    
    BiometricOnly --> SetupBio[Configurar Face ID / Touch ID]
    SetupBio --> SaveBio[Guardar configuración]
    
    SaveApple --> AskBiometric
    SaveGoogle --> AskBiometric
    SaveEmail --> AskBiometric
    SaveBio --> CreateUser
    
    AskBiometric{Habilitar Biometric?}
    AskBiometric -->|Sí| EnableBio[Activar Face ID / Touch ID]
    AskBiometric -->|No| CreateUser[Crear User en SwiftData]
    EnableBio --> CreateUser
    
    CreateUser --> SyncQuestion{Sincronizar con iCloud?}
    SyncQuestion -->|Sí| CloudSync[Sync a CloudKit]
    SyncQuestion -->|No| LocalOnly[Solo Local]
    
    CloudSync --> Complete
    LocalOnly --> Complete
    Complete([Autenticación Completa])
    
    style Start fill:#5AC8FA,color:#fff
    style Complete fill:#34C759,color:#fff
    style ErrorApple fill:#FF3B30,color:#fff
    style ErrorGoogle fill:#FF3B30,color:#fff
    style ShowError fill:#FF3B30,color:#fff
```

#### 3. Re-Autenticación (Usuario Existente)

```mermaid
flowchart TD
    Start([Usuario abre App con Auth requerida]) --> CheckMethod{Método configurado}
    
    CheckMethod -->|Biometric| BiometricAuth[Solicitar Face ID / Touch ID]
    CheckMethod -->|Password| PasswordAuth[Solicitar Password]
    CheckMethod -->|Apple ID| AppleReauth[Re-auth con Apple]
    
    BiometricAuth --> BiometricCheck{Verificación exitosa?}
    BiometricCheck -->|Sí| Success[Auth Success]
    BiometricCheck -->|No| BiometricFail[Auth Failed]
    BiometricFail --> Fallback[Fallback a Password]
    Fallback --> PasswordAuth
    
    PasswordAuth --> ValidatePass{Password correcto?}
    ValidatePass -->|Sí| Success
    ValidatePass -->|No| CheckAttempts{Intentos restantes?}
    CheckAttempts -->|Sí| PasswordAuth
    CheckAttempts -->|No| LockApp["Bloquear App (3 intentos fallidos)"]
    
    AppleReauth --> AppleCheck{Verificación exitosa?}
    AppleCheck -->|Sí| Success
    AppleCheck -->|No| AppleFail[Auth Failed]
    AppleFail --> Retry[Intentar de nuevo]
    Retry --> Start
    
    Success --> UpdateLogin[Actualizar lastLoginDate]
    UpdateLogin --> ShowApp([Mostrar App])
    
    LockApp --> RequireReset["Requiere Reset o recuperación"]
    
    style Start fill:#5AC8FA,color:#fff
    style ShowApp fill:#34C759,color:#fff
    style Success fill:#34C759,color:#fff
    style BiometricFail fill:#FF9500,color:#fff
    style AppleFail fill:#FF9500,color:#fff
    style LockApp fill:#FF3B30,color:#fff
    style RequireReset fill:#FF3B30,color:#fff
```

### Métodos de Autenticación Implementados

#### 1. Sign in with Apple (Obligatorio)

```swift
// AuthenticationService.swift
import AuthenticationServices

class AuthenticationService: NSObject, ObservableObject {
    @Published var currentUser: User?
    @Published var isAuthenticated = false
    
    // MARK: - Sign in with Apple
    func signInWithApple() {
        let request = ASAuthorizationAppleIDProvider().createRequest()
        request.requestedScopes = [.fullName, .email]
        
        let controller = ASAuthorizationController(authorizationRequests: [request])
        controller.delegate = self
        controller.presentationContextProvider = self
        controller.performRequests()
    }
}

extension AuthenticationService: ASAuthorizationControllerDelegate {
    func authorizationController(
        controller: ASAuthorizationController,
        didCompleteWithAuthorization authorization: ASAuthorization
    ) {
        guard let credential = authorization.credential as? ASAuthorizationAppleIDCredential else {
            return
        }
        
        let userID = credential.user
        let email = credential.email
        let fullName = credential.fullName
        
        // Crear o actualizar usuario
        Task { @MainActor in
            let user = User(
                email: email,
                displayName: fullName?.formatted() ?? "User",
                authMethod: .appleID
            )
            user.appleUserID = userID
            
            // Guardar en SwiftData
            try? await dataService.saveUser(user)
            
            // Guardar credential en Keychain
            saveToKeychain(userID: userID, credential: credential.identityToken)
            
            currentUser = user
            isAuthenticated = true
        }
    }
    
    func authorizationController(
        controller: ASAuthorizationController,
        didCompleteWithError error: Error
    ) {
        print("Apple Sign In failed: \(error.localizedDescription)")
    }
}
```

#### 2. Sign in with Google

```swift
// Requiere GoogleSignIn SDK
import GoogleSignIn

extension AuthenticationService {
    func signInWithGoogle() {
        guard let presentingVC = UIApplication.shared.windows.first?.rootViewController else {
            return
        }
        
        GIDSignIn.sharedInstance.signIn(withPresenting: presentingVC) { [weak self] result, error in
            guard let self = self else { return }
            
            if let error = error {
                print("Google Sign In failed: \(error.localizedDescription)")
                return
            }
            
            guard let user = result?.user,
                  let profile = user.profile else {
                return
            }
            
            Task { @MainActor in
                let budgetUser = User(
                    email: profile.email,
                    displayName: profile.name,
                    authMethod: .google
                )
                budgetUser.googleUserID = user.userID
                
                // Guardar en SwiftData
                try? await self.dataService.saveUser(budgetUser)
                
                // Guardar token en Keychain
                if let idToken = user.idToken?.tokenString {
                    self.saveToKeychain(userID: user.userID, credential: Data(idToken.utf8))
                }
                
                self.currentUser = budgetUser
                self.isAuthenticated = true
            }
        }
    }
}
```

#### 3. Biometric Authentication (Face ID / Touch ID)

```swift
import LocalAuthentication

extension AuthenticationService {
    func authenticateWithBiometrics() async throws -> Bool {
        let context = LAContext()
        var error: NSError?
        
        guard context.canEvaluatePolicy(.deviceOwnerAuthenticationWithBiometrics, error: &error) else {
            throw AuthError.biometricNotAvailable
        }
        
        let reason = "Unlock your budget data"
        
        do {
            let success = try await context.evaluatePolicy(
                .deviceOwnerAuthenticationWithBiometrics,
                localizedReason: reason
            )
            return success
        } catch {
            throw AuthError.biometricFailed(error.localizedDescription)
        }
    }
    
    func checkBiometricType() -> BiometricType {
        let context = LAContext()
        _ = context.canEvaluatePolicy(.deviceOwnerAuthenticationWithBiometrics, error: nil)
        
        switch context.biometryType {
        case .faceID:
            return .faceID
        case .touchID:
            return .touchID
        case .opticID:
            return .opticID
        default:
            return .none
        }
    }
}

enum BiometricType {
    case faceID
    case touchID
    case opticID
    case none
}

enum AuthError: Error {
    case biometricNotAvailable
    case biometricFailed(String)
    case passwordIncorrect
    case userNotFound
}
```

### Encriptación de Datos Sensibles

```swift
import CryptoKit

class EncryptionService {
    // Generar key única para el usuario
    static func generateEncryptionKey() -> SymmetricKey {
        SymmetricKey(size: .bits256)
    }
    
    // Encriptar datos sensibles
    static func encrypt(data: Data, key: SymmetricKey) throws -> Data {
        let sealedBox = try AES.GCM.seal(data, using: key)
        return sealedBox.combined!
    }
    
    // Desencriptar datos
    static func decrypt(encryptedData: Data, key: SymmetricKey) throws -> Data {
        let sealedBox = try AES.GCM.SealedBox(combined: encryptedData)
        return try AES.GCM.open(sealedBox, using: key)
    }
    
    // Encriptar montos (Decimal) antes de guardar
    static func encryptAmount(_ amount: Decimal, key: SymmetricKey) throws -> Data {
        let amountString = String(describing: amount)
        let data = amountString.data(using: .utf8)!
        return try encrypt(data: data, key: key)
    }
    
    // Desencriptar montos
    static func decryptAmount(_ encryptedData: Data, key: SymmetricKey) throws -> Decimal {
        let data = try decrypt(encryptedData: encryptedData, key: key)
        let string = String(data: data, encoding: .utf8)!
        return Decimal(string: string) ?? 0
    }
}
```

### Keychain Management

```swift
import Security

class KeychainService {
    enum KeychainError: Error {
        case duplicateItem
        case unknown(OSStatus)
        case itemNotFound
    }
    
    // Guardar en Keychain
    static func save(key: String, data: Data) throws {
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrAccount as String: key,
            kSecValueData as String: data,
            kSecAttrAccessible as String: kSecAttrAccessibleWhenUnlockedThisDeviceOnly
        ]
        
        let status = SecItemAdd(query as CFDictionary, nil)
        
        guard status != errSecDuplicateItem else {
            throw KeychainError.duplicateItem
        }
        
        guard status == errSecSuccess else {
            throw KeychainError.unknown(status)
        }
    }
    
    // Leer del Keychain
    static func load(key: String) throws -> Data {
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrAccount as String: key,
            kSecReturnData as String: true
        ]
        
        var result: AnyObject?
        let status = SecItemCopyMatching(query as CFDictionary, &result)
        
        guard status == errSecSuccess else {
            throw KeychainError.itemNotFound
        }
        
        return result as! Data
    }
    
    // Eliminar del Keychain
    static func delete(key: String) throws {
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrAccount as String: key
        ]
        
        let status = SecItemDelete(query as CFDictionary)
        
        guard status == errSecSuccess || status == errSecItemNotFound else {
            throw KeychainError.unknown(status)
        }
    }
    
    // Actualizar en Keychain
    static func update(key: String, data: Data) throws {
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrAccount as String: key
        ]
        
        let attributes: [String: Any] = [
            kSecValueData as String: data
        ]
        
        let status = SecItemUpdate(query as CFDictionary, attributes as CFDictionary)
        
        guard status == errSecSuccess else {
            throw KeychainError.unknown(status)
        }
    }
}

// Uso específico para la app
extension KeychainService {
    static let appleUserIDKey = "com.budgetapp.appleUserID"
    static let googleTokenKey = "com.budgetapp.googleToken"
    static let encryptionKey = "com.budgetapp.encryptionKey"
    static let passwordHashKey = "com.budgetapp.passwordHash"
    
    static func saveAppleCredential(userID: String, token: Data) throws {
        try save(key: appleUserIDKey, data: Data(userID.utf8))
        try save(key: "appleToken", data: token)
    }
    
    static func loadAppleCredential() throws -> (String, Data) {
        let userIDData = try load(key: appleUserIDKey)
        let userID = String(data: userIDData, encoding: .utf8)!
        let token = try load(key: "appleToken")
        return (userID, token)
    }
}
```

### Diagramas de Seguridad de Datos

Para mejor comprensión, la seguridad de datos se divide en 3 diagramas:

#### 1. Clasificación y Flujo de Datos

```mermaid
flowchart TB
    Start([Datos del Usuario]) --> Classify{Tipo de Dato?}
    
    Classify -->|Sensible| SensitiveGroup
    Classify -->|Normal| NormalGroup
    
    subgraph SensitiveGroup [" "]
        direction TB
        STitle["🔴 DATOS SENSIBLES - ENCRIPTADOS"]
        S1[💰 Montos de transacciones]
        S2[📝 Detalles de transacciones]
        S3[🏷️ Categorías personales]
        S4[📄 Notas privadas]
        STitle -.-> S1
        S1 --> S2
        S2 --> S3
        S3 --> S4
    end
    
    subgraph NormalGroup [" "]
        direction TB
        NTitle["🟢 DATOS NORMALES - SIN ENCRIPTAR"]
        N1[⚙️ Configuración general]
        N2[🎨 Preferencias de UI]
        N3[📅 Año/Mes actual]
        N4[🌍 Idioma]
        NTitle -.-> N1
        N1 --> N2
        N2 --> N3
        N3 --> N4
    end
    
    S4 --> EncryptProcess[🔐 Ver Diagrama 2: Encriptación]
    N4 --> DirectStore[📦 Almacenamiento Directo]
    
    EncryptProcess --> EncDB[("SwiftData Encrypted")]
    DirectStore --> PlainDB[("SwiftData Plain")]
    
    EncDB --> CloudEnc[("☁️ CloudKit Encrypted")]
    PlainDB --> CloudPlain[("☁️ CloudKit Plain")]
    
    style SensitiveGroup fill:#FF3B30,color:#fff
    style NormalGroup fill:#34C759,color:#fff
    style STitle fill:#8B0000,color:#fff
    style NTitle fill:#006400,color:#fff
    style EncryptProcess fill:#FF9500,color:#fff
    style EncDB fill:#5AC8FA,color:#fff
    style PlainDB fill:#5AC8FA,color:#fff
    style CloudEnc fill:#007AFF,color:#fff
    style CloudPlain fill:#007AFF,color:#fff
```

#### 2. Proceso de Encriptación (Datos Sensibles)

```mermaid
flowchart TD
    Start([Datos Sensibles]) --> Step1[1. Generar o Recuperar Key]
    
    Step1 --> CheckKey{Key existe?}
    CheckKey -->|No| GenerateKey[Generar nueva Key AES-256]
    CheckKey -->|Sí| RetrieveKey[Recuperar Key del Keychain]
    
    GenerateKey --> SaveKeychain[Guardar en Keychain con Secure Enclave]
    RetrieveKey --> UseKey
    SaveKeychain --> UseKey[2. Key lista para usar]
    
    UseKey --> Encrypt[3. Encriptar con AES.GCM.seal]
    
    Encrypt --> Details["Algoritmo: AES-256-GCM + 128-bit Auth Tag"]
    
    Details --> Store[4. Guardar datos encriptados]
    
    Store --> LocalDB[("SwiftData (Encrypted)")]
    LocalDB --> Sync{Sincronizar?}
    
    Sync -->|Sí| CloudDB[("CloudKit (Encrypted)")]
    Sync -->|No| Done([Proceso Completo])
    CloudDB --> Done
    
    style Start fill:#FF3B30,color:#fff
    style Encrypt fill:#FF9500,color:#fff
    style SaveKeychain fill:#34C759,color:#fff
    style LocalDB fill:#5AC8FA,color:#fff
    style CloudDB fill:#5AC8FA,color:#fff
    style Done fill:#34C759,color:#fff
```

#### 3. Acceso a Datos Encriptados y Capas de Seguridad

```mermaid
flowchart TD
    Request([App solicita datos sensibles]) --> CheckAuth{Usuario autenticado?}
    
    CheckAuth -->|No| RequireAuth[Solicitar Autenticación]
    CheckAuth -->|Sí| GetKey
    
    RequireAuth --> AuthMethod{Método disponible}
    AuthMethod -->|Face ID| FaceID[🔐 Face ID / Touch ID]
    AuthMethod -->|Password| Password[🔑 Ingresar Password]
    
    FaceID --> AuthSuccess{Success?}
    Password --> AuthSuccess
    
    AuthSuccess -->|No| Failed[❌ Acceso Denegado]
    AuthSuccess -->|Sí| GetKey[📦 Obtener Key del Keychain]
    
    GetKey --> Decrypt[🔓 Desencriptar con AES.GCM]
    Decrypt --> Verify[✅ Verificar Authentication Tag]
    
    Verify --> VerifyResult{Tag válido?}
    VerifyResult -->|No| DataCorrupted[💥 Datos Corruptos - Error]
    VerifyResult -->|Sí| ShowData[📱 Mostrar Datos en UI]
    
    ShowData --> Done([✅ Datos Accesibles])
    
    subgraph SecurityLayers [" "]
        direction TB
        LTitle["🛡️ CAPAS DE SEGURIDAD - DEFENSE IN DEPTH"]
        L1["1️⃣ Biometric Auth - Face ID / Touch ID"]
        L2["2️⃣ Keychain con Secure Enclave"]
        L3["3️⃣ Encriptación AES-256-GCM"]
        L4["4️⃣ CloudKit Private Database"]
        L5["5️⃣ App Sandbox & Code Signing"]
        
        LTitle -.-> L1
        L1 --> L2
        L2 --> L3
        L3 --> L4
        L4 --> L5
    end
    
    style Request fill:#5AC8FA,color:#fff
    style Done fill:#34C759,color:#fff
    style ShowData fill:#34C759,color:#fff
    style Failed fill:#FF3B30,color:#fff
    style DataCorrupted fill:#FF3B30,color:#fff
    style SecurityLayers fill:#2C2C2E,color:#fff
    style LTitle fill:#1C1C1E,color:#fff
    style GetKey fill:#FF9500,color:#fff
    style Decrypt fill:#FF9500,color:#fff
```

### Privacy y Compliance

#### Privacy Manifest Actualizado

```xml
<!-- PrivacyInfo.xcprivacy -->
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN">
<plist version="1.0">
<dict>
    <key>NSPrivacyTracking</key>
    <false/>
    
    <key>NSPrivacyTrackingDomains</key>
    <array/>
    
    <key>NSPrivacyCollectedDataTypes</key>
    <array>
        <!-- Información Financiera -->
        <dict>
            <key>NSPrivacyCollectedDataType</key>
            <string>NSPrivacyCollectedDataTypeFinancialInfo</string>
            <key>NSPrivacyCollectedDataTypeLinked</key>
            <true/>
            <key>NSPrivacyCollectedDataTypeTracking</key>
            <false/>
            <key>NSPrivacyCollectedDataTypePurposes</key>
            <array>
                <string>NSPrivacyCollectedDataTypePurposeAppFunctionality</string>
            </array>
        </dict>
        
        <!-- User ID -->
        <dict>
            <key>NSPrivacyCollectedDataType</key>
            <string>NSPrivacyCollectedDataTypeUserID</string>
            <key>NSPrivacyCollectedDataTypeLinked</key>
            <true/>
            <key>NSPrivacyCollectedDataTypeTracking</key>
            <false/>
            <key>NSPrivacyCollectedDataTypePurposes</key>
            <array>
                <string>NSPrivacyCollectedDataTypePurposeAppFunctionality</string>
            </array>
        </dict>
        
        <!-- Email -->
        <dict>
            <key>NSPrivacyCollectedDataType</key>
            <string>NSPrivacyCollectedDataTypeEmailAddress</string>
            <key>NSPrivacyCollectedDataTypeLinked</key>
            <true/>
            <key>NSPrivacyCollectedDataTypeTracking</key>
            <false/>
            <key>NSPrivacyCollectedDataTypePurposes</key>
            <array>
                <string>NSPrivacyCollectedDataTypePurposeAppFunctionality</string>
            </array>
        </dict>
    </array>
    
    <key>NSPrivacyAccessedAPITypes</key>
    <array>
        <!-- File Timestamp -->
        <dict>
            <key>NSPrivacyAccessedAPIType</key>
            <string>NSPrivacyAccessedAPICategoryFileTimestamp</string>
            <key>NSPrivacyAccessedAPITypeReasons</key>
            <array>
                <string>C617.1</string>
            </array>
        </dict>
        
        <!-- User Defaults -->
        <dict>
            <key>NSPrivacyAccessedAPIType</key>
            <string>NSPrivacyAccessedAPICategoryUserDefaults</string>
            <key>NSPrivacyAccessedAPITypeReasons</key>
            <array>
                <string>CA92.1</string>
            </array>
        </dict>
    </array>
</dict>
</plist>
```

#### Info.plist Entradas Requeridas (Completo)

**⚠️ IMPORTANTE**: Estos son TODOS los entries requeridos para pasar App Review.

##### Info.plist - iOS

```xml
<!-- Info.plist -->

<!-- ==================== PRIVACY PERMISSIONS ==================== -->

<!-- Biometric Authentication (REQUERIDO si usas Face ID/Touch ID) -->
<key>NSFaceIDUsageDescription</key>
<string>Budget Planner uses Face ID to securely access your financial data.</string>

<!-- Photo Library (para export de reportes) -->
<key>NSPhotoLibraryUsageDescription</key>
<string>Budget Planner needs access to save exported budget reports to your Photos.</string>

<key>NSPhotoLibraryAddUsageDescription</key>
<string>Save budget reports and charts to your Photos.</string>

<!-- ==================== APP TRANSPORT SECURITY ==================== -->

<key>NSAppTransportSecurity</key>
<dict>
    <key>NSAllowsArbitraryLoads</key>
    <false/>
    <!-- Solo permite HTTPS -->
</dict>

<!-- ==================== EXPORT COMPLIANCE (CRÍTICO) ==================== -->

<!-- REQUERIDO para todas las apps -->
<key>ITSAppUsesNonExemptEncryption</key>
<false/>
<!-- 
    false = Solo usas HTTPS/TLS estándar (mayoría de apps)
    true = Usas encriptación custom (requiere ITSEncryptionExportComplianceCode)
-->

<!-- ==================== DEVICE CAPABILITIES ==================== -->

<key>UIRequiredDeviceCapabilities</key>
<array>
    <string>arm64</string>
</array>

<!-- ==================== BACKGROUND MODES ==================== -->

<!-- Para CloudKit sync en background -->
<key>UIBackgroundModes</key>
<array>
    <string>fetch</string>
    <string>remote-notification</string>
</array>

<!-- ==================== SUPPORTED ORIENTATIONS ==================== -->

<!-- iPhone -->
<key>UISupportedInterfaceOrientations</key>
<array>
    <string>UIInterfaceOrientationPortrait</string>
    <string>UIInterfaceOrientationLandscapeLeft</string>
    <string>UIInterfaceOrientationLandscapeRight</string>
</array>

<!-- iPad (todas las orientaciones) -->
<key>UISupportedInterfaceOrientations~ipad</key>
<array>
    <string>UIInterfaceOrientationPortrait</string>
    <string>UIInterfaceOrientationPortraitUpsideDown</string>
    <string>UIInterfaceOrientationLandscapeLeft</string>
    <string>UIInterfaceOrientationLandscapeRight</string>
</array>

<!-- ==================== PRIVACY URLS (REQUERIDO) ==================== -->

<key>NSPrivacyPolicyURL</key>
<string>https://budgetapp.com/privacy</string>

<key>NSTermsOfServiceURL</key>
<string>https://budgetapp.com/terms</string>

<!-- ==================== APP DISPLAY ==================== -->

<key>CFBundleDisplayName</key>
<string>Budget Planner</string>

<key>UILaunchScreen</key>
<dict>
    <key>UIImageName</key>
    <string>LaunchImage</string>
    <key>UIColorName</key>
    <string>LaunchBackgroundColor</string>
</dict>

<!-- ==================== MISC ==================== -->

<!-- Required for iCloud -->
<key>NSUbiquitousContainers</key>
<dict>
    <key>iCloud.com.tudominio.BudgetApp</key>
    <dict>
        <key>NSUbiquitousContainerIsDocumentScopePublic</key>
        <true/>
        <key>NSUbiquitousContainerName</key>
        <string>Budget Planner</string>
        <key>NSUbiquitousContainerSupportedFolderLevels</key>
        <string>Any</string>
    </dict>
</dict>
```

##### Info.plist - macOS

```xml
<!-- Info.plist - macOS Specific -->

<!-- Minimum System Version (REQUERIDO) -->
<key>LSMinimumSystemVersion</key>
<string>14.0</string>

<!-- Bundle Display Name -->
<key>CFBundleDisplayName</key>
<string>Budget Planner</string>

<!-- High Resolution Capable -->
<key>NSHighResolutionCapable</key>
<true/>

<!-- Supports Automatic Graphics Switching -->
<key>NSSupportsAutomaticGraphicsSwitching</key>
<true/>

<!-- Main Storyboard (si usas) -->
<key>NSMainStoryboardFile</key>
<string>Main</string>

<!-- Principal Class -->
<key>NSPrincipalClass</key>
<string>NSApplication</string>

<!-- Privacy URLs (REQUERIDO) -->
<key>NSPrivacyPolicyURL</key>
<string>https://budgetapp.com/privacy</string>

<key>NSTermsOfServiceURL</key>
<string>https://budgetapp.com/terms</string>

<!-- Export Compliance (CRÍTICO) -->
<key>ITSAppUsesNonExemptEncryption</key>
<false/>

<!-- App Category -->
<key>LSApplicationCategoryType</key>
<string>public.app-category.finance</string>

<!-- Supports Dark Mode -->
<key>NSRequiresAquaSystemAppearance</key>
<false/>
```

### Features de Seguridad Adicionales

#### 1. App Lock / Auto-Lock

```swift
class SecurityManager: ObservableObject {
    @Published var isLocked = false
    @Published var requiresAuth = false
    
    private var backgroundDate: Date?
    private let lockTimeout: TimeInterval = 60 // 60 segundos
    
    func appDidEnterBackground() {
        backgroundDate = Date()
    }
    
    func appWillEnterForeground() {
        guard let backgroundDate = backgroundDate else { return }
        
        let elapsed = Date().timeIntervalSince(backgroundDate)
        
        if elapsed > lockTimeout {
            isLocked = true
            requiresAuth = true
        }
    }
    
    func lockApp() {
        isLocked = true
        requiresAuth = true
    }
    
    func unlockApp() async throws {
        let authenticated = try await AuthenticationService.shared.authenticateWithBiometrics()
        
        if authenticated {
            isLocked = false
            requiresAuth = false
        }
    }
}
```

#### 2. Screen Capture Protection

```swift
// Blur screen cuando app entra a background
extension View {
    func protectSensitiveContent() -> some View {
        self.modifier(ScreenCaptureProtectionModifier())
    }
}

struct ScreenCaptureProtectionModifier: ViewModifier {
    @Environment(\.scenePhase) var scenePhase
    @State private var isBlurred = false
    
    func body(content: Content) -> some View {
        content
            .blur(radius: isBlurred ? 20 : 0)
            .onChange(of: scenePhase) { oldPhase, newPhase in
                isBlurred = newPhase == .background
            }
    }
}
```

#### 3. Secure Text Entry

```swift
struct SecureAmountField: View {
    @Binding var amount: String
    @State private var isSecure = true
    
    var body: some View {
        HStack {
            if isSecure {
                SecureField("Amount", text: $amount)
                    .keyboardType(.decimalPad)
            } else {
                TextField("Amount", text: $amount)
                    .keyboardType(.decimalPad)
            }
            
            Button {
                isSecure.toggle()
            } label: {
                Image(systemName: isSecure ? "eye.slash" : "eye")
                    .foregroundStyle(.secondary)
            }
        }
    }
}
```

### Actualización de Archivos Clave

**Agregar a BudgetCore/Models**:
- `User.swift` - Modelo de usuario
- `AuthMethod.swift` - Enum de métodos de auth

**Agregar a BudgetCore/Services**:
- `AuthenticationService.swift` - Servicio de autenticación
- `EncryptionService.swift` - Servicio de encriptación
- `KeychainService.swift` - Gestión de Keychain
- `SecurityManager.swift` - Manager de seguridad

**Agregar a BudgetApp-iOS/Views**:
- `Auth/WelcomeView.swift`
- `Auth/SignInView.swift`
- `Auth/BiometricSetupView.swift`
- `Auth/LockedView.swift`

### Checklist de Seguridad

**Autenticación**:
- [ ] Sign in with Apple implementado
- [ ] Sign in with Google implementado
- [ ] Email/Password con hash
- [ ] Face ID / Touch ID configurado
- [ ] Opción "Skip" para uso local

**Encriptación**:
- [ ] AES-256 para datos sensibles
- [ ] Keys en Keychain con Secure Enclave
- [ ] Montos encriptados
- [ ] Detalles de transacciones encriptados

**Keychain**:
- [ ] Credentials guardados en Keychain
- [ ] Encryption keys en Keychain
- [ ] Acceso solo cuando unlocked

**Privacy**:
- [ ] Privacy Manifest completo
- [ ] Permiso Face ID en Info.plist
- [ ] Privacy Policy URL
- [ ] Terms of Service URL
- [ ] Analytics opt-in (no opt-out)

**UI/UX**:
- [ ] Lock screen después de timeout
- [ ] Blur screen en background
- [ ] Biometric prompt en launch
- [ ] Fallback a password
- [ ] Lock después de 3 intentos fallidos

**Testing**:
- [ ] Test todos los métodos de auth
- [ ] Test encriptación/decriptación
- [ ] Test Keychain operations
- [ ] Test biometric auth
- [ ] Test offline mode
- [ ] Test sin iCloud

### Account Deletion (GDPR Compliance)

**⚠️ CRÍTICO**: App Store Guideline 5.1.1(v) - Si la app permite crear cuentas, DEBE permitir eliminarlas dentro de la app.

#### Implementación Requerida

```swift
// AGREGAR a AuthenticationService.swift

extension AuthenticationService {
    /// Elimina la cuenta del usuario completamente
    /// Requerido por App Store Guideline 5.1.1(v) - Account Deletion
    @MainActor
    func deleteAccount() async throws {
        guard let user = currentUser else {
            throw AuthError.userNotFound
        }
        
        // Mostrar confirmación al usuario
        // (implementar en la UI)
        
        do {
            // 1. Eliminar todos los datos de CloudKit
            try await cloudSyncService.deleteAllUserData()
            
            // 2. Eliminar todos los datos locales de SwiftData
            try await dataService.deleteAllData()
            
            // 3. Eliminar credentials del Keychain
            try KeychainService.delete(key: KeychainService.appleUserIDKey)
            try KeychainService.delete(key: KeychainService.googleTokenKey)
            try KeychainService.delete(key: KeychainService.encryptionKey)
            try KeychainService.delete(key: KeychainService.passwordHashKey)
            
            // 4. Revoke tokens según método de auth
            switch user.authMethod {
            case .google:
                GIDSignIn.sharedInstance.signOut()
                GIDSignIn.sharedInstance.disconnect()
            case .appleID:
                // Apple ID no requiere revoke explícito
                break
            case .emailPassword, .biometric, .localOnly:
                // No hay tokens externos
                break
            }
            
            // 5. Limpiar UserDefaults
            UserDefaults.standard.removePersistentDomain(forName: Bundle.main.bundleIdentifier!)
            
            // 6. Logout
            currentUser = nil
            isAuthenticated = false
            
            print("✅ Account deleted successfully")
            
        } catch {
            print("❌ Error deleting account: \(error.localizedDescription)")
            throw AppError.custom("Failed to delete account. Please try again.")
        }
    }
    
    /// Preparar datos para download antes de eliminar cuenta
    /// Requerido por GDPR - Right to Data Portability
    @MainActor
    func prepareDataExport() async throws -> URL {
        let dataService = self.dataService
        
        // Export all data to JSON
        let exportData: [String: Any] = [
            "user": [
                "email": currentUser?.email ?? "",
                "displayName": currentUser?.displayName ?? "",
                "createdAt": currentUser?.createdAt.ISO8601Format() ?? ""
            ],
            "categories": try await dataService.fetchCategories().map { category in
                [
                    "name": category.name,
                    "type": category.type.rawValue,
                    "color": category.colorHex
                ]
            },
            "transactions": try await dataService.fetchTransactions().map { transaction in
                [
                    "date": transaction.date.ISO8601Format(),
                    "amount": String(describing: transaction.amount),
                    "category": transaction.category?.name ?? "",
                    "details": transaction.details,
                    "type": transaction.type.rawValue
                ]
            },
            "budgetEntries": try await dataService.fetchBudgetEntries(year: 0).map { entry in
                [
                    "year": entry.year,
                    "month": entry.month,
                    "category": entry.category?.name ?? "",
                    "plannedAmount": String(describing: entry.plannedAmount),
                    "actualAmount": String(describing: entry.actualAmount)
                ]
            }
        ]
        
        // Write to file
        let jsonData = try JSONSerialization.data(withJSONObject: exportData, options: .prettyPrinted)
        
        let documentsPath = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
        let exportURL = documentsPath.appendingPathComponent("budget_data_export_\(Date().timeIntervalSince1970).json")
        
        try jsonData.write(to: exportURL)
        
        return exportURL
    }
}
```

#### UI para Account Deletion

```swift
// Views/Settings/AccountSettingsView.swift
struct AccountSettingsView: View {
    @Environment(\.dismiss) private var dismiss
    @State private var showingDeleteConfirmation = false
    @State private var showingExportOptions = false
    @State private var isDeleting = false
    
    let authService: AuthenticationService
    
    var body: some View {
        List {
            Section {
                Text(authService.currentUser?.displayName ?? "User")
                    .font(.headline)
                
                if let email = authService.currentUser?.email {
                    Text(email)
                        .font(.subheadline)
                        .foregroundStyle(.secondary)
                }
            } header: {
                Text("Account Info")
            }
            
            Section {
                Button {
                    showingExportOptions = true
                } label: {
                    Label("Download My Data", systemImage: "arrow.down.circle")
                }
            } header: {
                Text("Data Management")
            } footer: {
                Text("Export all your budget data before deleting your account.")
            }
            
            Section {
                Button(role: .destructive) {
                    showingDeleteConfirmation = true
                } label: {
                    if isDeleting {
                        ProgressView()
                    } else {
                        Label("Delete Account", systemImage: "trash")
                            .foregroundStyle(.red)
                    }
                }
                .disabled(isDeleting)
            } footer: {
                Text("This will permanently delete your account and all associated data. This action cannot be undone.")
                    .foregroundStyle(.red)
            }
        }
        .navigationTitle("Account Settings")
        .confirmationDialog("Delete Account", isPresented: $showingDeleteConfirmation) {
            Button("Download Data First", role: .cancel) {
                showingExportOptions = true
            }
            Button("Delete Without Export", role: .destructive) {
                Task {
                    await deleteAccount()
                }
            }
        } message: {
            Text("Are you sure you want to delete your account? This action cannot be undone.")
        }
        .sheet(isPresented: $showingExportOptions) {
            DataExportView(authService: authService)
        }
    }
    
    private func deleteAccount() async {
        isDeleting = true
        
        do {
            try await authService.deleteAccount()
            dismiss()
        } catch {
            // Show error alert
            print("Error: \(error)")
        }
        
        isDeleting = false
    }
}
```

#### Checklist GDPR

- [ ] Implementar `deleteAccount()` en AuthenticationService
- [ ] Implementar `prepareDataExport()` para download
- [ ] Agregar AccountSettingsView a Settings
- [ ] Confirmación de eliminación con doble check
- [ ] Opción de exportar datos antes de eliminar
- [ ] Test de eliminación completa
- [ ] Verificar que CloudKit data se elimina
- [ ] Verificar que Keychain se limpia
- [ ] Privacy Policy incluye derecho a eliminación
- [ ] Documentar proceso en App Store metadata

---

## Sistema de Notificaciones

### NotificationService

El servicio centralizado para gestionar todas las notificaciones de la aplicación, incluyendo permisos, programación, y manejo de acciones.

```swift
import Foundation
import UserNotifications
import SwiftData

/// Tipos de notificaciones soportadas
enum NotificationType: String, Codable {
    case budgetAlert = "budget_alert"
    case transactionReminder = "transaction_reminder"
    case weeklySummary = "weekly_summary"
    case monthlySummary = "monthly_summary"
    case goalAchieved = "goal_achieved"
    
    var categoryIdentifier: String {
        return "category_\(self.rawValue)"
    }
}

/// Modelo para representar una notificación
struct AppNotification: Identifiable, Codable {
    let id: String
    let type: NotificationType
    let title: String
    let body: String
    let date: Date
    var isRead: Bool
    var data: [String: String]?
    
    init(id: String = UUID().uuidString, type: NotificationType, title: String, body: String, date: Date = Date(), isRead: Bool = false, data: [String: String]? = nil) {
        self.id = id
        self.type = type
        self.title = title
        self.body = body
        self.date = date
        self.isRead = isRead
        self.data = data
    }
}

@Observable
class NotificationService: NSObject, UNUserNotificationCenterDelegate {
    static let shared = NotificationService()
    
    var notificationHistory: [AppNotification] = []
    var isAuthorized: Bool = false
    var pendingNotifications: [UNNotificationRequest] = []
    
    private let center = UNUserNotificationCenter.current()
    private let dataService: DataService
    
    override init() {
        // Initialize with dependency injection pattern
        self.dataService = DataService(modelContainer: .init(for: Category.self, BudgetEntry.self, Transaction.self, Settings.self, User.self))
        super.init()
        center.delegate = self
        setupNotificationCategories()
        loadNotificationHistory()
    }
    
    // MARK: - Permission Management
    
    /// Solicita permisos de notificaciones al usuario
    @MainActor
    func requestAuthorization() async throws {
        let options: UNAuthorizationOptions = [.alert, .badge, .sound, .provisional]
        do {
            isAuthorized = try await center.requestAuthorization(options: options)
            
            if isAuthorized {
                await refreshPendingNotifications()
                print("✅ Notification authorization granted")
            } else {
                print("❌ Notification authorization denied")
            }
        } catch {
            print("❌ Error requesting notification authorization: \(error)")
            throw error
        }
    }
    
    /// Verifica el estado actual de los permisos
    @MainActor
    func checkAuthorizationStatus() async {
        let settings = await center.notificationSettings()
        isAuthorized = settings.authorizationStatus == .authorized || settings.authorizationStatus == .provisional
    }
    
    // MARK: - Notification Categories Setup
    
    private func setupNotificationCategories() {
        // Budget Alert Actions
        let viewDetailsAction = UNNotificationAction(
            identifier: "VIEW_DETAILS",
            title: "view_details".localized,
            options: [.foreground]
        )
        
        let dismissAction = UNNotificationAction(
            identifier: "DISMISS",
            title: "dismiss".localized,
            options: []
        )
        
        let budgetAlertCategory = UNNotificationCategory(
            identifier: NotificationType.budgetAlert.categoryIdentifier,
            actions: [viewDetailsAction, dismissAction],
            intentIdentifiers: [],
            options: [.customDismissAction]
        )
        
        // Transaction Reminder Actions
        let addTransactionAction = UNNotificationAction(
            identifier: "ADD_TRANSACTION",
            title: "add_transaction".localized,
            options: [.foreground]
        )
        
        let reminderCategory = UNNotificationCategory(
            identifier: NotificationType.transactionReminder.categoryIdentifier,
            actions: [addTransactionAction, dismissAction],
            intentIdentifiers: [],
            options: []
        )
        
        // Summary Actions
        let viewReportAction = UNNotificationAction(
            identifier: "VIEW_REPORT",
            title: "view_report".localized,
            options: [.foreground]
        )
        
        let summaryCategory = UNNotificationCategory(
            identifier: NotificationType.weeklySummary.categoryIdentifier,
            actions: [viewReportAction, dismissAction],
            intentIdentifiers: [],
            options: []
        )
        
        center.setNotificationCategories([budgetAlertCategory, reminderCategory, summaryCategory])
    }
    
    // MARK: - Schedule Notifications
    
    /// Programa una notificación genérica
    func scheduleNotification(
        type: NotificationType,
        title: String,
        body: String,
        triggerDate: Date,
        repeats: Bool = false,
        data: [String: String]? = nil
    ) async throws {
        guard isAuthorized else {
            print("⚠️ Notifications not authorized")
            return
        }
        
        let content = UNMutableNotificationContent()
        content.title = title
        content.body = body
        content.sound = .default
        content.categoryIdentifier = type.categoryIdentifier
        content.badge = await getNextBadgeNumber()
        
        // Add custom data
        if let data = data {
            content.userInfo = data
        }
        content.userInfo["notificationType"] = type.rawValue
        
        // Create trigger
        let calendar = Calendar.current
        let components = calendar.dateComponents([.year, .month, .day, .hour, .minute], from: triggerDate)
        let trigger = UNCalendarNotificationTrigger(dateMatching: components, repeats: repeats)
        
        // Create request
        let identifier = "\(type.rawValue)_\(UUID().uuidString)"
        let request = UNNotificationRequest(identifier: identifier, content: content, trigger: trigger)
        
        // Schedule notification
        try await center.add(request)
        
        // Save to history
        let notification = AppNotification(
            id: identifier,
            type: type,
            title: title,
            body: body,
            date: triggerDate,
            isRead: false,
            data: data
        )
        await addToHistory(notification)
        
        print("✅ Notification scheduled: \(title) at \(triggerDate)")
    }
    
    /// Programa una alerta de presupuesto
    func scheduleBudgetAlert(
        category: Category,
        budgetAmount: Decimal,
        currentAmount: Decimal,
        percentage: Double
    ) async throws {
        let title = "budget_alert_title".localized
        let body = String(format: "budget_alert_body".localized, category.name, Int(percentage * 100))
        
        let data: [String: String] = [
            "categoryId": category.id.uuidString,
            "budgetAmount": String(describing: budgetAmount),
            "currentAmount": String(describing: currentAmount),
            "percentage": String(percentage)
        ]
        
        // Schedule for immediate delivery
        try await scheduleNotification(
            type: .budgetAlert,
            title: title,
            body: body,
            triggerDate: Date().addingTimeInterval(1), // 1 second delay
            repeats: false,
            data: data
        )
    }
    
    /// Programa un recordatorio de transacción
    func scheduleTransactionReminder(at date: Date, repeats: Bool = false) async throws {
        let title = "transaction_reminder_title".localized
        let body = "transaction_reminder_body".localized
        
        try await scheduleNotification(
            type: .transactionReminder,
            title: title,
            body: body,
            triggerDate: date,
            repeats: repeats
        )
    }
    
    /// Programa un resumen semanal
    func scheduleWeeklySummary(dayOfWeek: Int, hour: Int) async throws {
        guard let nextDate = getNextOccurrence(dayOfWeek: dayOfWeek, hour: hour) else {
            print("❌ Could not calculate next weekly summary date")
            return
        }
        
        let title = "weekly_summary_title".localized
        let body = "weekly_summary_body".localized
        
        try await scheduleNotification(
            type: .weeklySummary,
            title: title,
            body: body,
            triggerDate: nextDate,
            repeats: true
        )
    }
    
    /// Programa un resumen mensual
    func scheduleMonthlyiSummary(dayOfMonth: Int, hour: Int) async throws {
        guard let nextDate = getNextOccurrence(dayOfMonth: dayOfMonth, hour: hour) else {
            print("❌ Could not calculate next monthly summary date")
            return
        }
        
        let title = "monthly_summary_title".localized
        let body = "monthly_summary_body".localized
        
        try await scheduleNotification(
            type: .monthlySummary,
            title: title,
            body: body,
            triggerDate: nextDate,
            repeats: true
        )
    }
    
    /// Notifica cuando se alcanza una meta
    func notifyGoalAchieved(goalName: String, amount: Decimal) async throws {
        let title = "goal_achieved_title".localized
        let body = String(format: "goal_achieved_body".localized, goalName, amount.formatted())
        
        let data: [String: String] = [
            "goalName": goalName,
            "amount": String(describing: amount)
        ]
        
        try await scheduleNotification(
            type: .goalAchieved,
            title: title,
            body: body,
            triggerDate: Date().addingTimeInterval(1),
            repeats: false,
            data: data
        )
    }
    
    // MARK: - Notification Management
    
    /// Cancela una notificación específica
    func cancelNotification(identifier: String) async {
        center.removePendingNotificationRequests(withIdentifiers: [identifier])
        await removeFromHistory(identifier: identifier)
        print("✅ Notification cancelled: \(identifier)")
    }
    
    /// Cancela todas las notificaciones de un tipo
    func cancelNotifications(ofType type: NotificationType) async {
        let pending = await center.pendingNotificationRequests()
        let identifiersToRemove = pending
            .filter { $0.identifier.starts(with: type.rawValue) }
            .map { $0.identifier }
        
        center.removePendingNotificationRequests(withIdentifiers: identifiersToRemove)
        print("✅ Cancelled \(identifiersToRemove.count) notifications of type: \(type.rawValue)")
    }
    
    /// Cancela todas las notificaciones pendientes
    func cancelAllNotifications() async {
        center.removeAllPendingNotificationRequests()
        center.removeAllDeliveredNotifications()
        await MainActor.run {
            notificationHistory.removeAll()
        }
        print("✅ All notifications cancelled")
    }
    
    /// Actualiza la lista de notificaciones pendientes
    @MainActor
    func refreshPendingNotifications() async {
        pendingNotifications = await center.pendingNotificationRequests()
        print("📋 Pending notifications: \(pendingNotifications.count)")
    }
    
    // MARK: - Badge Management
    
    private func getNextBadgeNumber() async -> NSNumber {
        let delivered = await center.deliveredNotifications()
        let unreadCount = delivered.filter { notification in
            guard let userInfo = notification.request.content.userInfo as? [String: Any],
                  let isRead = userInfo["isRead"] as? Bool else {
                return true
            }
            return !isRead
        }.count
        
        return NSNumber(value: unreadCount + 1)
    }
    
    /// Limpia el badge del icono de la app
    @MainActor
    func clearBadge() {
        UNUserNotificationCenter.current().setBadgeCount(0)
    }
    
    // MARK: - Notification History
    
    @MainActor
    private func addToHistory(_ notification: AppNotification) {
        notificationHistory.insert(notification, at: 0)
        saveNotificationHistory()
    }
    
    @MainActor
    private func removeFromHistory(identifier: String) {
        notificationHistory.removeAll { $0.id == identifier }
        saveNotificationHistory()
    }
    
    @MainActor
    func markAsRead(identifier: String) {
        if let index = notificationHistory.firstIndex(where: { $0.id == identifier }) {
            notificationHistory[index].isRead = true
            saveNotificationHistory()
        }
    }
    
    @MainActor
    func clearHistory() {
        notificationHistory.removeAll()
        saveNotificationHistory()
    }
    
    private func saveNotificationHistory() {
        if let encoded = try? JSONEncoder().encode(notificationHistory) {
            UserDefaults.standard.set(encoded, forKey: "notificationHistory")
        }
    }
    
    private func loadNotificationHistory() {
        Task { @MainActor in
            if let data = UserDefaults.standard.data(forKey: "notificationHistory"),
               let decoded = try? JSONDecoder().decode([AppNotification].self, from: data) {
                notificationHistory = decoded
            }
        }
    }
    
    // MARK: - Helper Methods
    
    private func getNextOccurrence(dayOfWeek: Int, hour: Int) -> Date? {
        let calendar = Calendar.current
        var components = DateComponents()
        components.weekday = dayOfWeek // 1 = Sunday, 7 = Saturday
        components.hour = hour
        components.minute = 0
        
        return calendar.nextDate(after: Date(), matching: components, matchingPolicy: .nextTime)
    }
    
    private func getNextOccurrence(dayOfMonth: Int, hour: Int) -> Date? {
        let calendar = Calendar.current
        var components = DateComponents()
        components.day = dayOfMonth
        components.hour = hour
        components.minute = 0
        
        return calendar.nextDate(after: Date(), matching: components, matchingPolicy: .nextTime)
    }
    
    // MARK: - UNUserNotificationCenterDelegate
    
    /// Maneja notificaciones cuando la app está en foreground
    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        willPresent notification: UNNotification,
        withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void
    ) {
        // Show notification even when app is in foreground
        completionHandler([.banner, .sound, .badge])
        
        // Add to history
        let content = notification.request.content
        if let typeString = content.userInfo["notificationType"] as? String,
           let type = NotificationType(rawValue: typeString) {
            let appNotification = AppNotification(
                id: notification.request.identifier,
                type: type,
                title: content.title,
                body: content.body,
                isRead: false,
                data: content.userInfo as? [String: String]
            )
            Task { @MainActor in
                await addToHistory(appNotification)
            }
        }
    }
    
    /// Maneja la respuesta del usuario a una notificación
    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        didReceive response: UNNotificationResponse,
        withCompletionHandler completionHandler: @escaping () -> Void
    ) {
        let identifier = response.notification.request.identifier
        let actionIdentifier = response.actionIdentifier
        let userInfo = response.notification.request.content.userInfo
        
        Task { @MainActor in
            // Mark as read
            markAsRead(identifier: identifier)
            
            // Handle actions
            switch actionIdentifier {
            case "VIEW_DETAILS":
                // Navigate to budget details
                NotificationCenter.default.post(
                    name: .navigateToBudgetDetails,
                    object: nil,
                    userInfo: userInfo
                )
                
            case "ADD_TRANSACTION":
                // Navigate to add transaction
                NotificationCenter.default.post(
                    name: .navigateToAddTransaction,
                    object: nil
                )
                
            case "VIEW_REPORT":
                // Navigate to dashboard
                NotificationCenter.default.post(
                    name: .navigateToDashboard,
                    object: nil
                )
                
            case UNNotificationDefaultActionIdentifier:
                // User tapped the notification itself
                if let typeString = userInfo["notificationType"] as? String,
                   let type = NotificationType(rawValue: typeString) {
                    handleDefaultAction(for: type, userInfo: userInfo)
                }
                
            case UNNotificationDismissActionIdentifier:
                // User dismissed the notification
                print("Notification dismissed: \(identifier)")
                
            default:
                break
            }
            
            completionHandler()
        }
    }
    
    private func handleDefaultAction(for type: NotificationType, userInfo: [AnyHashable: Any]) {
        switch type {
        case .budgetAlert:
            NotificationCenter.default.post(name: .navigateToBudgetDetails, object: nil, userInfo: userInfo)
        case .transactionReminder:
            NotificationCenter.default.post(name: .navigateToAddTransaction, object: nil)
        case .weeklySummary, .monthlySummary:
            NotificationCenter.default.post(name: .navigateToDashboard, object: nil)
        case .goalAchieved:
            NotificationCenter.default.post(name: .navigateToGoals, object: nil, userInfo: userInfo)
        }
    }
}

// MARK: - Notification Names

extension Notification.Name {
    static let navigateToBudgetDetails = Notification.Name("navigateToBudgetDetails")
    static let navigateToAddTransaction = Notification.Name("navigateToAddTransaction")
    static let navigateToDashboard = Notification.Name("navigateToDashboard")
    static let navigateToGoals = Notification.Name("navigateToGoals")
}
```

### Actualización del Modelo Settings

Agregar soporte para preferencias de notificaciones en el modelo `Settings`:

```swift
@Model
final class Settings {
    @Attribute(.unique) var id: UUID
    var yearInView: Int
    var currency: String
    var dateFormat: String
    var firstDayOfWeek: Int
    var preferredLanguage: String
    var theme: String
    
    // Notification Preferences
    var notificationsEnabled: Bool
    var budgetAlertThreshold: Double // 0.75 = 75%, 0.9 = 90%, 1.0 = 100%
    var budgetAlertAt75: Bool
    var budgetAlertAt90: Bool
    var budgetAlertAt100: Bool
    var weeklyReportEnabled: Bool
    var weeklyReportDay: Int // 1 = Sunday, 7 = Saturday
    var weeklyReportHour: Int // 0-23
    var monthlyReportEnabled: Bool
    var monthlyReportDay: Int // 1-28
    var monthlyReportHour: Int // 0-23
    var transactionRemindersEnabled: Bool
    var reminderTime: Date?
    var reminderFrequency: ReminderFrequency
    var goalNotificationsEnabled: Bool
    
    enum ReminderFrequency: String, Codable {
        case daily
        case weekly
        case monthly
        case custom
    }
    
    init(
        id: UUID = UUID(),
        yearInView: Int = Calendar.current.component(.year, from: Date()),
        currency: String = "USD",
        dateFormat: String = "MM/dd/yyyy",
        firstDayOfWeek: Int = 1,
        preferredLanguage: String = "en",
        theme: String = "system",
        notificationsEnabled: Bool = false,
        budgetAlertThreshold: Double = 0.9,
        budgetAlertAt75: Bool = false,
        budgetAlertAt90: Bool = true,
        budgetAlertAt100: Bool = true,
        weeklyReportEnabled: Bool = false,
        weeklyReportDay: Int = 1,
        weeklyReportHour: Int = 9,
        monthlyReportEnabled: Bool = false,
        monthlyReportDay: Int = 1,
        monthlyReportHour: Int = 9,
        transactionRemindersEnabled: Bool = false,
        reminderTime: Date? = nil,
        reminderFrequency: ReminderFrequency = .daily,
        goalNotificationsEnabled: Bool = true
    ) {
        self.id = id
        self.yearInView = yearInView
        self.currency = currency
        self.dateFormat = dateFormat
        self.firstDayOfWeek = firstDayOfWeek
        self.preferredLanguage = preferredLanguage
        self.theme = theme
        self.notificationsEnabled = notificationsEnabled
        self.budgetAlertThreshold = budgetAlertThreshold
        self.budgetAlertAt75 = budgetAlertAt75
        self.budgetAlertAt90 = budgetAlertAt90
        self.budgetAlertAt100 = budgetAlertAt100
        self.weeklyReportEnabled = weeklyReportEnabled
        self.weeklyReportDay = weeklyReportDay
        self.weeklyReportHour = weeklyReportHour
        self.monthlyReportEnabled = monthlyReportEnabled
        self.monthlyReportDay = monthlyReportDay
        self.monthlyReportHour = monthlyReportHour
        self.transactionRemindersEnabled = transactionRemindersEnabled
        self.reminderTime = reminderTime
        self.reminderFrequency = reminderFrequency
        self.goalNotificationsEnabled = goalNotificationsEnabled
    }
}
```

### Tipos de Notificaciones

#### 1. Budget Alerts (Alertas de Presupuesto)

Se activan automáticamente cuando se alcanza un porcentaje del presupuesto mensual:

- **75% alcanzado**: Advertencia temprana
- **90% alcanzado**: Advertencia urgente
- **100% alcanzado**: Presupuesto excedido
- **110%+ alcanzado**: Alerta crítica

**Configuración**:
- Umbral personalizable (por defecto 90%)
- Selección de porcentajes a monitorear
- Por categoría o presupuesto total
- Frecuencia: Una vez por nivel alcanzado

**Ejemplo de implementación**:

```swift
// En TransactionViewModel después de guardar transacción
func checkBudgetAlerts(for category: Category, month: Int, year: Int) async {
    guard let settings = try? await dataService.fetchSettings().first,
          settings.notificationsEnabled else {
        return
    }
    
    // Obtener presupuesto y gasto actual
    let budgetEntry = try? await dataService.fetchBudgetEntry(
        category: category,
        month: month,
        year: year
    )
    
    guard let budget = budgetEntry else { return }
    
    let percentage = Double(truncating: budget.actualAmount as NSDecimalNumber) /
                    Double(truncating: budget.plannedAmount as NSDecimalNumber)
    
    // Verificar si se debe enviar alerta
    let shouldAlert = (percentage >= 0.75 && settings.budgetAlertAt75 && !budget.alerted75) ||
                     (percentage >= 0.90 && settings.budgetAlertAt90 && !budget.alerted90) ||
                     (percentage >= 1.00 && settings.budgetAlertAt100 && !budget.alerted100)
    
    if shouldAlert {
        try? await NotificationService.shared.scheduleBudgetAlert(
            category: category,
            budgetAmount: budget.plannedAmount,
            currentAmount: budget.actualAmount,
            percentage: percentage
        )
        
        // Marcar como alertado
        if percentage >= 1.00 {
            budget.alerted100 = true
        } else if percentage >= 0.90 {
            budget.alerted90 = true
        } else if percentage >= 0.75 {
            budget.alerted75 = true
        }
    }
}
```

#### 2. Transaction Reminders (Recordatorios de Transacciones)

Recordatorios programables para registrar transacciones:

- **Frecuencia**: Diaria, semanal, mensual o personalizada
- **Hora configurable**: Por defecto 20:00
- **Inteligentes**: Se pueden basar en patrones de gasto anteriores

**Uso típico**:
- Recordatorio diario al final del día
- Recordatorio semanal los domingos
- Recordatorio mensual al final del mes

#### 3. Weekly Summary (Resumen Semanal)

Resumen automático de gastos de la semana:

- **Contenido**:
  - Total gastado en la semana
  - Comparación con semana anterior
  - Top 3 categorías de gasto
  - Balance restante

- **Configuración**:
  - Día de la semana (por defecto domingo)
  - Hora (por defecto 9:00 AM)
  - Habilitar/deshabilitar

**Ejemplo de generación**:

```swift
func generateWeeklySummary() async throws -> String {
    let calendar = Calendar.current
    let today = Date()
    let weekAgo = calendar.date(byAdding: .day, value: -7, to: today)!
    
    let transactions = try await dataService.fetchTransactions(
        from: weekAgo,
        to: today,
        type: .expense
    )
    
    let total = transactions.reduce(Decimal.zero) { $0 + $1.amount }
    let topCategories = Dictionary(grouping: transactions) { $0.category }
        .mapValues { $0.reduce(Decimal.zero) { $0 + $1.amount } }
        .sorted { $0.value > $1.value }
        .prefix(3)
    
    var summary = "Esta semana gastaste \(total.formatted()). "
    if !topCategories.isEmpty {
        summary += "Principales: "
        summary += topCategories.map { "\($0.key?.name ?? "Other"): \($0.value.formatted())" }
            .joined(separator: ", ")
    }
    
    return summary
}
```

#### 4. Monthly Summary (Resumen Mensual)

Resumen completo del mes:

- **Contenido**:
  - Total de ingresos y gastos
  - Balance final
  - Cumplimiento del presupuesto
  - Ahorros del mes
  - Comparación con mes anterior

- **Timing**: Primer día del mes siguiente (configurable)

#### 5. Goal Achieved (Meta Alcanzada)

Notificación de celebración cuando se alcanza una meta de ahorro:

- **Trigger**: Automático al detectar que se alcanzó el objetivo
- **Contenido**: Felicitación personalizada
- **Acciones**: Ver detalles, establecer nueva meta

### Views de Notificaciones

#### NotificationCenterView

Vista para mostrar el historial de notificaciones dentro de la app:

```swift
import SwiftUI

struct NotificationCenterView: View {
    @Environment(\.dismiss) private var dismiss
    @State private var notificationService = NotificationService.shared
    @State private var selectedFilter: NotificationFilter = .all
    
    enum NotificationFilter: String, CaseIterable {
        case all = "all"
        case budgetAlerts = "budget_alerts"
        case reminders = "reminders"
        case summaries = "summaries"
        
        var localizedTitle: String {
            rawValue.localized
        }
    }
    
    var filteredNotifications: [AppNotification] {
        switch selectedFilter {
        case .all:
            return notificationService.notificationHistory
        case .budgetAlerts:
            return notificationService.notificationHistory.filter { $0.type == .budgetAlert }
        case .reminders:
            return notificationService.notificationHistory.filter { $0.type == .transactionReminder }
        case .summaries:
            return notificationService.notificationHistory.filter {
                $0.type == .weeklySummary || $0.type == .monthlySummary
            }
        }
    }
    
    var body: some View {
        NavigationStack {
            VStack(spacing: 0) {
                // Filter Picker
                Picker("filter".localized, selection: $selectedFilter) {
                    ForEach(NotificationFilter.allCases, id: \.self) { filter in
                        Text(filter.localizedTitle).tag(filter)
                    }
                }
                .pickerStyle(.segmented)
                .padding()
                
                // Notifications List
                if filteredNotifications.isEmpty {
                    emptyStateView
                } else {
                    List {
                        ForEach(filteredNotifications) { notification in
                            NotificationRow(notification: notification)
                                .swipeActions(edge: .trailing, allowsFullSwipe: true) {
                                    Button(role: .destructive) {
                                        deleteNotification(notification)
                                    } label: {
                                        Label("delete".localized, systemImage: "trash")
                                    }
                                }
                                .onTapGesture {
                                    markAsRead(notification)
                                }
                        }
                    }
                    .listStyle(.insetGrouped)
                }
            }
            .navigationTitle("notifications".localized)
            .navigationBarTitleDisplayMode(.large)
            .toolbar {
                ToolbarItem(placement: .navigationBarLeading) {
                    Button("close".localized) {
                        dismiss()
                    }
                }
                
                ToolbarItem(placement: .navigationBarTrailing) {
                    Menu {
                        Button {
                            markAllAsRead()
                        } label: {
                            Label("mark_all_read".localized, systemImage: "envelope.open")
                        }
                        
                        Button(role: .destructive) {
                            clearHistory()
                        } label: {
                            Label("clear_all".localized, systemImage: "trash")
                        }
                    } label: {
                        Image(systemName: "ellipsis.circle")
                    }
                }
            }
        }
    }
    
    private var emptyStateView: some View {
        ContentUnavailableView {
            Label("no_notifications".localized, systemImage: "bell.slash")
        } description: {
            Text("no_notifications_description".localized)
        }
    }
    
    private func markAsRead(_ notification: AppNotification) {
        notificationService.markAsRead(identifier: notification.id)
    }
    
    private func markAllAsRead() {
        notificationService.notificationHistory.forEach { notification in
            if !notification.isRead {
                notificationService.markAsRead(identifier: notification.id)
            }
        }
    }
    
    private func deleteNotification(_ notification: AppNotification) {
        Task {
            await notificationService.cancelNotification(identifier: notification.id)
        }
    }
    
    private func clearHistory() {
        notificationService.clearHistory()
    }
}

struct NotificationRow: View {
    let notification: AppNotification
    
    var body: some View {
        HStack(alignment: .top, spacing: 12) {
            // Icon
            iconForType(notification.type)
                .font(.title2)
                .foregroundStyle(colorForType(notification.type))
                .frame(width: 40, height: 40)
                .background(colorForType(notification.type).opacity(0.1))
                .clipShape(Circle())
            
            // Content
            VStack(alignment: .leading, spacing: 4) {
                HStack {
                    Text(notification.title)
                        .font(.headline)
                        .foregroundStyle(notification.isRead ? .secondary : .primary)
                    
                    Spacer()
                    
                    if !notification.isRead {
                        Circle()
                            .fill(.blue)
                            .frame(width: 8, height: 8)
                    }
                }
                
                Text(notification.body)
                    .font(.subheadline)
                    .foregroundStyle(.secondary)
                    .lineLimit(2)
                
                Text(notification.date, style: .relative)
                    .font(.caption)
                    .foregroundStyle(.tertiary)
            }
        }
        .padding(.vertical, 4)
    }
    
    private func iconForType(_ type: NotificationType) -> Image {
        switch type {
        case .budgetAlert:
            return Image(systemName: "exclamationmark.triangle.fill")
        case .transactionReminder:
            return Image(systemName: "clock.fill")
        case .weeklySummary, .monthlySummary:
            return Image(systemName: "chart.bar.fill")
        case .goalAchieved:
            return Image(systemName: "star.fill")
        }
    }
    
    private func colorForType(_ type: NotificationType) -> Color {
        switch type {
        case .budgetAlert:
            return .red
        case .transactionReminder:
            return .orange
        case .weeklySummary, .monthlySummary:
            return .blue
        case .goalAchieved:
            return .green
        }
    }
}
```

#### NotificationSettingsView

Vista para configurar las preferencias de notificaciones:

```swift
import SwiftUI

struct NotificationSettingsView: View {
    @Environment(\.modelContext) private var modelContext
    @State private var settings: Settings?
    @State private var notificationService = NotificationService.shared
    @State private var showingAuthorizationAlert = false
    
    var body: some View {
        List {
            // Master Toggle
            Section {
                Toggle("enable_notifications".localized, isOn: binding(\.notificationsEnabled))
                    .onChange(of: settings?.notificationsEnabled ?? false) { oldValue, newValue in
                        if newValue && !notificationService.isAuthorized {
                            requestNotificationPermission()
                        }
                    }
            } footer: {
                Text("notification_permission_footer".localized)
            }
            
            if settings?.notificationsEnabled == true {
                // Budget Alerts
                Section("budget_alerts".localized) {
                    Toggle("alert_at_75_percent".localized, isOn: binding(\.budgetAlertAt75))
                    Toggle("alert_at_90_percent".localized, isOn: binding(\.budgetAlertAt90))
                    Toggle("alert_at_100_percent".localized, isOn: binding(\.budgetAlertAt100))
                } footer: {
                    Text("budget_alerts_footer".localized)
                }
                
                // Transaction Reminders
                Section("transaction_reminders".localized) {
                    Toggle("enable_reminders".localized, isOn: binding(\.transactionRemindersEnabled))
                    
                    if settings?.transactionRemindersEnabled == true {
                        DatePicker(
                            "reminder_time".localized,
                            selection: binding(\.reminderTime) ?? .constant(Date()),
                            displayedComponents: .hourAndMinute
                        )
                        
                        Picker("frequency".localized, selection: binding(\.reminderFrequency) ?? .constant(.daily)) {
                            Text("daily".localized).tag(Settings.ReminderFrequency.daily)
                            Text("weekly".localized).tag(Settings.ReminderFrequency.weekly)
                            Text("monthly".localized).tag(Settings.ReminderFrequency.monthly)
                        }
                    }
                } footer: {
                    Text("reminders_footer".localized)
                }
                
                // Weekly Summary
                Section("weekly_summary".localized) {
                    Toggle("enable_weekly_summary".localized, isOn: binding(\.weeklyReportEnabled))
                    
                    if settings?.weeklyReportEnabled == true {
                        Picker("day_of_week".localized, selection: binding(\.weeklyReportDay) ?? .constant(1)) {
                            ForEach(1...7, id: \.self) { day in
                                Text(dayName(for: day)).tag(day)
                            }
                        }
                        
                        Picker("time".localized, selection: binding(\.weeklyReportHour) ?? .constant(9)) {
                            ForEach(0..<24, id: \.self) { hour in
                                Text("\(hour):00").tag(hour)
                            }
                        }
                    }
                } footer: {
                    Text("weekly_summary_footer".localized)
                }
                
                // Monthly Summary
                Section("monthly_summary".localized) {
                    Toggle("enable_monthly_summary".localized, isOn: binding(\.monthlyReportEnabled))
                    
                    if settings?.monthlyReportEnabled == true {
                        Picker("day_of_month".localized, selection: binding(\.monthlyReportDay) ?? .constant(1)) {
                            ForEach(1...28, id: \.self) { day in
                                Text("Day \(day)").tag(day)
                            }
                        }
                        
                        Picker("time".localized, selection: binding(\.monthlyReportHour) ?? .constant(9)) {
                            ForEach(0..<24, id: \.self) { hour in
                                Text("\(hour):00").tag(hour)
                            }
                        }
                    }
                } footer: {
                    Text("monthly_summary_footer".localized)
                }
                
                // Goal Notifications
                Section("goal_notifications".localized) {
                    Toggle("enable_goal_notifications".localized, isOn: binding(\.goalNotificationsEnabled))
                } footer: {
                    Text("goal_notifications_footer".localized)
                }
                
                // Test Notification
                Section {
                    Button("send_test_notification".localized) {
                        sendTestNotification()
                    }
                }
            }
        }
        .navigationTitle("notification_settings".localized)
        .navigationBarTitleDisplayMode(.large)
        .task {
            await loadSettings()
            await notificationService.checkAuthorizationStatus()
        }
        .alert("notification_permission_required".localized, isPresented: $showingAuthorizationAlert) {
            Button("open_settings".localized) {
                openAppSettings()
            }
            Button("cancel".localized, role: .cancel) { }
        } message: {
            Text("notification_permission_message".localized)
        }
    }
    
    private func binding<T>(_ keyPath: WritableKeyPath<Settings, T>) -> Binding<T>? {
        guard let settings = settings else { return nil }
        return Binding(
            get: { settings[keyPath: keyPath] },
            set: { settings[keyPath: keyPath] = $0; saveSettings() }
        )
    }
    
    private func loadSettings() async {
        let descriptor = FetchDescriptor<Settings>()
        settings = try? modelContext.fetch(descriptor).first
    }
    
    private func saveSettings() {
        try? modelContext.save()
        scheduleNotificationsBasedOnSettings()
    }
    
    private func requestNotificationPermission() {
        Task {
            do {
                try await notificationService.requestAuthorization()
                if !notificationService.isAuthorized {
                    await MainActor.run {
                        showingAuthorizationAlert = true
                        settings?.notificationsEnabled = false
                    }
                }
            } catch {
                print("Error requesting authorization: \(error)")
            }
        }
    }
    
    private func scheduleNotificationsBasedOnSettings() {
        Task {
            guard let settings = settings, settings.notificationsEnabled else {
                await notificationService.cancelAllNotifications()
                return
            }
            
            // Schedule weekly summary
            if settings.weeklyReportEnabled {
                try? await notificationService.scheduleWeeklySummary(
                    dayOfWeek: settings.weeklyReportDay,
                    hour: settings.weeklyReportHour
                )
            } else {
                await notificationService.cancelNotifications(ofType: .weeklySummary)
            }
            
            // Schedule monthly summary
            if settings.monthlyReportEnabled {
                try? await notificationService.scheduleMonthlySummary(
                    dayOfMonth: settings.monthlyReportDay,
                    hour: settings.monthlyReportHour
                )
            } else {
                await notificationService.cancelNotifications(ofType: .monthlySummary)
            }
            
            // Schedule transaction reminders
            if settings.transactionRemindersEnabled, let reminderTime = settings.reminderTime {
                let repeats = settings.reminderFrequency == .daily
                try? await notificationService.scheduleTransactionReminder(
                    at: reminderTime,
                    repeats: repeats
                )
            } else {
                await notificationService.cancelNotifications(ofType: .transactionReminder)
            }
        }
    }
    
    private func sendTestNotification() {
        Task {
            let title = "test_notification_title".localized
            let body = "test_notification_body".localized
            try? await notificationService.scheduleNotification(
                type: .transactionReminder,
                title: title,
                body: body,
                triggerDate: Date().addingTimeInterval(5)
            )
        }
    }
    
    private func dayName(for day: Int) -> String {
        let formatter = DateFormatter()
        formatter.locale = Locale(identifier: settings?.preferredLanguage ?? "en")
        return formatter.weekdaySymbols[day - 1]
    }
    
    private func openAppSettings() {
        if let url = URL(string: UIApplication.openSettingsURLString) {
            UIApplication.shared.open(url)
        }
    }
}
```

### Diagrama de Flujo de Notificaciones

```mermaid
flowchart TD
    Start([Trigger de Notificación]) --> TriggerType{Tipo de Trigger}
    
    TriggerType -->|Evento| EventTriggers
    TriggerType -->|Tiempo| TimeTriggers
    
    subgraph EventTriggers [" "]
        ETTitle["⚡ TRIGGERS POR EVENTO"]
        ET1[Transacción guardada]
        ET2[Presupuesto alcanzado %]
        ET3[Meta de ahorro alcanzada]
        ET4[Sincronización completada]
        
        ETTitle -.-> ET1
        ET1 --> ET2
        ET2 --> ET3
        ET3 --> ET4
    end
    
    subgraph TimeTriggers [" "]
        TTTitle["⏰ TRIGGERS POR TIEMPO"]
        TT1[Hora programada del día]
        TT2[Día específico de semana]
        TT3[Día específico del mes]
        TT4[Intervalo personalizado]
        
        TTTitle -.-> TT1
        TT1 --> TT2
        TT2 --> TT3
        TT3 --> TT4
    end
    
    ET4 --> CheckPermissions
    TT4 --> CheckPermissions
    
    subgraph CheckPermissions [" "]
        CPTitle["🔐 VERIFICAR PERMISOS"]
        CP1{Notificaciones habilitadas?}
        CP2{Autorización del sistema?}
        CP3{Configuración específica?}
        
        CPTitle -.-> CP1
        CP1 -->|No| Blocked[❌ Bloqueado]
        CP1 -->|Sí| CP2
        CP2 -->|No| Blocked
        CP2 -->|Sí| CP3
        CP3 -->|No| Blocked
        CP3 -->|Sí| Allowed[✅ Permitido]
    end
    
    Blocked --> End([No se envía notificación])
    
    Allowed --> PrepareContent
    
    subgraph PrepareContent [" "]
        PCTitle["📝 PREPARAR CONTENIDO"]
        PC1[Generar título]
        PC2[Generar cuerpo]
        PC3[Agregar datos personalizados]
        PC4[Configurar acciones]
        PC5[Establecer badge]
        
        PCTitle -.-> PC1
        PC1 --> PC2
        PC2 --> PC3
        PC3 --> PC4
        PC4 --> PC5
    end
    
    PC5 --> Schedule[📤 Programar con UNUserNotificationCenter]
    
    Schedule --> SaveHistory[💾 Guardar en historial]
    
    SaveHistory --> WaitDelivery[⏳ Esperar entrega]
    
    WaitDelivery --> AppState{Estado de la app}
    
    AppState -->|Foreground| ShowInApp[Mostrar banner en app]
    AppState -->|Background| ShowLockScreen[Mostrar en lock screen]
    AppState -->|Closed| ShowBanner[Mostrar banner del sistema]
    
    ShowInApp --> UserAction
    ShowLockScreen --> UserAction
    ShowBanner --> UserAction
    
    subgraph UserAction [" "]
        UATitle["👤 ACCIÓN DEL USUARIO"]
        UA1{Usuario interactúa}
        UA2[Tap en notificación]
        UA3[Tap en acción]
        UA4[Dismiss]
        UA5[Ignorar]
        
        UATitle -.-> UA1
        UA1 -->|Tap| UA2
        UA1 -->|Acción| UA3
        UA1 -->|Dismiss| UA4
        UA1 -->|Ignore| UA5
    end
    
    UA2 --> HandleTap[Navegar a vista correspondiente]
    UA3 --> HandleAction[Ejecutar acción]
    UA4 --> MarkRead[Marcar como leída]
    UA5 --> StayPending[Permanece en centro de notificaciones]
    
    HandleTap --> UpdateBadge[Actualizar badge]
    HandleAction --> UpdateBadge
    MarkRead --> UpdateBadge
    
    UpdateBadge --> Done([✅ Proceso completo])
    StayPending --> Done
    
    style Start fill:#5AC8FA,color:#fff
    style EventTriggers fill:#FF9500,color:#fff
    style ETTitle fill:#CC7000,color:#fff
    style TimeTriggers fill:#34C759,color:#fff
    style TTTitle fill:#2D7A2D,color:#fff
    style CheckPermissions fill:#AF52DE,color:#fff
    style CPTitle fill:#8B3FA8,color:#fff
    style Blocked fill:#FF3B30,color:#fff
    style Allowed fill:#34C759,color:#fff
    style PrepareContent fill:#5AC8FA,color:#fff
    style PCTitle fill:#0077CC,color:#fff
    style UserAction fill:#FF9500,color:#fff
    style UATitle fill:#CC7000,color:#fff
    style Done fill:#34C759,color:#fff
    style End fill:#8E8E93,color:#fff
```

### Localización de Strings de Notificaciones

Agregar a `Localizable.strings`:

**English (en)**:
```
// Notifications
"notifications" = "Notifications";
"notification_settings" = "Notification Settings";
"enable_notifications" = "Enable Notifications";
"notification_permission_footer" = "Receive alerts and reminders about your budget.";
"budget_alerts" = "Budget Alerts";
"alert_at_75_percent" = "Alert at 75%";
"alert_at_90_percent" = "Alert at 90%";
"alert_at_100_percent" = "Alert at 100%";
"budget_alerts_footer" = "Receive alerts when you reach a percentage of your budget.";
"transaction_reminders" = "Transaction Reminders";
"enable_reminders" = "Enable Reminders";
"reminder_time" = "Reminder Time";
"frequency" = "Frequency";
"daily" = "Daily";
"weekly" = "Weekly";
"monthly" = "Monthly";
"reminders_footer" = "Get reminded to log your transactions.";
"weekly_summary" = "Weekly Summary";
"enable_weekly_summary" = "Enable Weekly Summary";
"day_of_week" = "Day of Week";
"time" = "Time";
"weekly_summary_footer" = "Receive a summary of your spending every week.";
"monthly_summary" = "Monthly Summary";
"enable_monthly_summary" = "Enable Monthly Summary";
"day_of_month" = "Day of Month";
"monthly_summary_footer" = "Receive a summary of your spending every month.";
"goal_notifications" = "Goal Notifications";
"enable_goal_notifications" = "Enable Goal Notifications";
"goal_notifications_footer" = "Get notified when you achieve your savings goals.";
"send_test_notification" = "Send Test Notification";
"notification_permission_required" = "Permission Required";
"notification_permission_message" = "Please enable notifications in Settings to receive alerts.";
"open_settings" = "Open Settings";
"no_notifications" = "No Notifications";
"no_notifications_description" = "You don't have any notifications yet.";
"mark_all_read" = "Mark All as Read";
"clear_all" = "Clear All";
"all" = "All";
"budget_alerts" = "Budget Alerts";
"reminders" = "Reminders";
"summaries" = "Summaries";
"view_details" = "View Details";
"dismiss" = "Dismiss";
"add_transaction" = "Add Transaction";
"view_report" = "View Report";

// Notification Content
"budget_alert_title" = "Budget Alert";
"budget_alert_body" = "You've reached %d%% of your %@ budget";
"transaction_reminder_title" = "Time to Log Transactions";
"transaction_reminder_body" = "Don't forget to log your expenses for today!";
"weekly_summary_title" = "Your Weekly Summary";
"weekly_summary_body" = "Tap to see how you did this week";
"monthly_summary_title" = "Your Monthly Summary";
"monthly_summary_body" = "Tap to see your complete month report";
"goal_achieved_title" = "Goal Achieved! 🎉";
"goal_achieved_body" = "Congratulations! You've reached your %@ goal of %@";
"test_notification_title" = "Test Notification";
"test_notification_body" = "Notifications are working correctly!";
```

**Spanish (es)**:
```
// Notificaciones
"notifications" = "Notificaciones";
"notification_settings" = "Configuración de Notificaciones";
"enable_notifications" = "Habilitar Notificaciones";
"notification_permission_footer" = "Recibe alertas y recordatorios sobre tu presupuesto.";
"budget_alerts" = "Alertas de Presupuesto";
"alert_at_75_percent" = "Alerta al 75%";
"alert_at_90_percent" = "Alerta al 90%";
"alert_at_100_percent" = "Alerta al 100%";
"budget_alerts_footer" = "Recibe alertas cuando alcances un porcentaje de tu presupuesto.";
"transaction_reminders" = "Recordatorios de Transacciones";
"enable_reminders" = "Habilitar Recordatorios";
"reminder_time" = "Hora del Recordatorio";
"frequency" = "Frecuencia";
"daily" = "Diaria";
"weekly" = "Semanal";
"monthly" = "Mensual";
"reminders_footer" = "Recibe recordatorios para registrar tus transacciones.";
"weekly_summary" = "Resumen Semanal";
"enable_weekly_summary" = "Habilitar Resumen Semanal";
"day_of_week" = "Día de la Semana";
"time" = "Hora";
"weekly_summary_footer" = "Recibe un resumen de tus gastos cada semana.";
"monthly_summary" = "Resumen Mensual";
"enable_monthly_summary" = "Habilitar Resumen Mensual";
"day_of_month" = "Día del Mes";
"monthly_summary_footer" = "Recibe un resumen de tus gastos cada mes.";
"goal_notifications" = "Notificaciones de Metas";
"enable_goal_notifications" = "Habilitar Notificaciones de Metas";
"goal_notifications_footer" = "Recibe notificaciones cuando alcances tus metas de ahorro.";
"send_test_notification" = "Enviar Notificación de Prueba";
"notification_permission_required" = "Permiso Requerido";
"notification_permission_message" = "Por favor habilita las notificaciones en Configuración para recibir alertas.";
"open_settings" = "Abrir Configuración";
"no_notifications" = "Sin Notificaciones";
"no_notifications_description" = "Aún no tienes notificaciones.";
"mark_all_read" = "Marcar Todas como Leídas";
"clear_all" = "Limpiar Todas";
"all" = "Todas";
"budget_alerts" = "Alertas de Presupuesto";
"reminders" = "Recordatorios";
"summaries" = "Resúmenes";
"view_details" = "Ver Detalles";
"dismiss" = "Descartar";
"add_transaction" = "Añadir Transacción";
"view_report" = "Ver Reporte";

// Contenido de Notificaciones
"budget_alert_title" = "Alerta de Presupuesto";
"budget_alert_body" = "Has alcanzado el %d%% de tu presupuesto de %@";
"transaction_reminder_title" = "Hora de Registrar Transacciones";
"transaction_reminder_body" = "¡No olvides registrar tus gastos de hoy!";
"weekly_summary_title" = "Tu Resumen Semanal";
"weekly_summary_body" = "Toca para ver cómo te fue esta semana";
"monthly_summary_title" = "Tu Resumen Mensual";
"monthly_summary_body" = "Toca para ver tu reporte completo del mes";
"goal_achieved_title" = "¡Meta Alcanzada! 🎉";
"goal_achieved_body" = "¡Felicitaciones! Has alcanzado tu meta de %@ de %@";
"test_notification_title" = "Notificación de Prueba";
"test_notification_body" = "¡Las notificaciones funcionan correctamente!";
```

### Actualización de Info.plist

#### iOS (BudgetApp-iOS/Info.plist)

Agregar:

```xml
<!-- Notification Permission -->
<key>NSUserNotificationsUsageDescription</key>
<string>$(PRODUCT_NAME) needs notification access to send you budget alerts and reminders.</string>
<key>NSUserNotificationsUsageDescription</key>
<string>Recibe alertas cuando alcances tu presupuesto y recordatorios para registrar gastos.</string>

<!-- Background Modes (ya existe pero verificar incluye) -->
<key>UIBackgroundModes</key>
<array>
    <string>remote-notification</string>
    <string>fetch</string>
</array>
```

#### macOS (BudgetApp-Mac/Info.plist)

Agregar:

```xml
<!-- Notification Permission -->
<key>NSUserNotificationsUsageDescription</key>
<string>$(PRODUCT_NAME) needs notification access to send you budget alerts and reminders.</string>
```

### Integración en la Arquitectura

El `NotificationService` se integra en varios puntos de la aplicación:

1. **En TransactionViewModel**: Verificar alertas de presupuesto después de guardar transacciones
2. **En BudgetViewModel**: Notificar cuando se alcancen metas
3. **En Settings**: Configurar preferencias de notificaciones
4. **En App Delegate/Scene Delegate**: Configurar el delegado de UNUserNotificationCenter
5. **En ContentView**: Manejar navegación desde notificaciones

**Ejemplo de integración en App**:

```swift
@main
struct BudgetApp: App {
    @State private var notificationService = NotificationService.shared
    
    var body: some Scene {
        WindowGroup {
            ContentView()
                .onAppear {
                    Task {
                        await notificationService.checkAuthorizationStatus()
                    }
                }
                .onReceive(NotificationCenter.default.publisher(for: .navigateToBudgetDetails)) { notification in
                    // Handle navigation
                }
                .onReceive(NotificationCenter.default.publisher(for: .navigateToAddTransaction)) { _ in
                    // Handle navigation
                }
                .onReceive(NotificationCenter.default.publisher(for: .navigateToDashboard)) { _ in
                    // Handle navigation
                }
        }
    }
}
```

### Checklist de Implementación

- [ ] Agregar `NotificationService.swift` a BudgetCore/Services
- [ ] Actualizar modelo `Settings` con preferencias de notificaciones
- [ ] Crear `NotificationCenterView.swift`
- [ ] Crear `NotificationSettingsView.swift`
- [ ] Agregar strings localizados (inglés y español)
- [ ] Actualizar Info.plist con permisos
- [ ] Integrar en TransactionViewModel para alertas de presupuesto
- [ ] Integrar en BudgetViewModel para metas
- [ ] Configurar categories de notificaciones
- [ ] Implementar manejo de acciones de notificaciones
- [ ] Agregar navegación desde notificaciones en ContentView
- [ ] Programar notificaciones recurrentes (weekly/monthly)
- [ ] Implementar generación de resúmenes
- [ ] Agregar badge management
- [ ] Implementar historial de notificaciones
- [ ] Testing de notificaciones en foreground y background
- [ ] Testing en iOS y macOS
- [ ] Verificar cumplimiento de HIG para notificaciones
- [ ] Documentar en App Store metadata

---

## ViewModels Principales

### BudgetViewModel

Gestiona CRUD de categorías y budget entries, calcula totales mensuales y anuales.

```swift
import Foundation
import SwiftData
import Observation

@Observable
class BudgetViewModel {
    var categories: [Category] = []
    var budgetEntries: [BudgetEntry] = []
    var selectedYear: Int = Calendar.current.component(.year, from: Date())
    var selectedMonth: Int?
    
    private let modelContext: ModelContext
    private let dataService: DataService
    
    init(modelContext: ModelContext) {
        self.modelContext = modelContext
        self.dataService = DataService(modelContext: modelContext)
    }
    
    // CRUD operations
    func fetchCategories() async throws
    func addCategory(_ category: Category) async throws
    func updateCategory(_ category: Category) async throws
    func deleteCategory(_ category: Category) async throws
    
    func fetchBudgetEntries(year: Int, month: Int?) async throws
    func updateBudgetEntry(_ entry: BudgetEntry) async throws
    
    // Calculations
    func totalIncomeForMonth(_ month: Int, year: Int) -> Decimal
    func totalExpensesForMonth(_ month: Int, year: Int) -> Decimal
    func totalSavingsForMonth(_ month: Int, year: Int) -> Decimal
    func totalForYear(_ year: Int, type: CategoryType) -> Decimal
    func balanceForMonth(_ month: Int, year: Int) -> Decimal
}
```

### TransactionViewModel

Maneja CRUD de transacciones y cálculo de balance running.

```swift
import Foundation
import SwiftData
import Observation

@Observable
class TransactionViewModel {
    var transactions: [Transaction] = []
    var filteredTransactions: [Transaction] = []
    var currentBalance: Decimal = 0
    
    private let modelContext: ModelContext
    private let dataService: DataService
    
    init(modelContext: ModelContext) {
        self.modelContext = modelContext
        self.dataService = DataService(modelContext: modelContext)
    }
    
    // CRUD operations
    func fetchTransactions() async throws
    func addTransaction(_ transaction: Transaction) async throws
    func updateTransaction(_ transaction: Transaction) async throws
    func deleteTransaction(_ transaction: Transaction) async throws
    
    // Filtering
    func filterByDate(from: Date, to: Date)
    func filterByCategory(_ category: Category)
    func filterByType(_ type: TransactionType)
    
    // Calculations
    func calculateRunningBalance() -> Decimal
    func transactionsByMonth(year: Int, month: Int) -> [Transaction]
    
    // Export
    func exportToCSV() -> String
}
```

### DashboardViewModel

Agrega datos para métricas y prepara datos para gráficos.

```swift
import Foundation
import SwiftData
import Observation

@Observable
class DashboardViewModel {
    var selectedPeriod: Period = .totalYear
    var selectedYear: Int = Calendar.current.component(.year, from: Date())
    
    var periodCompleted: Double = 0
    var trackingBalance: Decimal = 0
    var savingsPercentage: Double = 0
    
    private let modelContext: ModelContext
    private let budgetViewModel: BudgetViewModel
    private let transactionViewModel: TransactionViewModel
    
    enum Period {
        case totalYear, q1, q2, q3, q4
        case month(Int)
    }
    
    init(modelContext: ModelContext) {
        self.modelContext = modelContext
        self.budgetViewModel = BudgetViewModel(modelContext: modelContext)
        self.transactionViewModel = TransactionViewModel(modelContext: modelContext)
    }
    
    // Metrics calculations
    func calculatePeriodCompleted() -> Double
    func calculateTrackingBalance() -> Decimal
    func calculateSavingsPercentage() -> Double
    
    // Chart data preparation
    func monthlyIncomeVsExpensesData() -> [(month: String, income: Decimal, expenses: Decimal)]
    func expenseBreakdownData() -> [(category: String, amount: Decimal)]
    func savingsProgressData() -> [(month: String, amount: Decimal)]
    func annualComparisonData() -> [(year: Int, income: Decimal, expenses: Decimal, savings: Decimal)]
}
```

---

## Flujos de la Aplicación

Esta sección detalla los flujos operacionales completos de la aplicación.

### Flujo de Inicio de Aplicación (App Launch)

```mermaid
flowchart TD
    Start([Usuario abre App]) --> CheckInstall{Primera vez?}
    
    CheckInstall -->|Sí| FirstLaunchFlow
    CheckInstall -->|No| NormalLaunchFlow
    
    subgraph FirstLaunchFlow["Primera Instalación"]
        FL1[Crear ModelContainer]
        FL2[Inicializar Settings]
        FL3[Crear Categorías Default]
        FL4[Configurar CloudKit]
        FL5[Mostrar Onboarding]
        
        FL1 --> FL2
        FL2 --> FL3
        FL3 --> FL4
        FL4 --> FL5
    end
    
    subgraph NormalLaunchFlow["Launch Normal"]
        NL1[Cargar ModelContainer]
        NL2[Verificar iCloud Status]
        NL3{iCloud Available?}
        NL4[Iniciar Background Sync]
        NL5[Sync Disabled Mode]
        
        NL1 --> NL2
        NL2 --> NL3
        NL3 -->|Sí| NL4
        NL3 -->|No| NL5
    end
    
    FL5 --> LoadDataFlow
    NL4 --> LoadDataFlow
    NL5 --> LoadDataFlow
    
    subgraph LoadDataFlow["Cargar Datos"]
        LD1[Fetch Settings]
        LD2[Fetch Categories]
        LD3[Fetch Current Year Budget]
        LD4[Calculate Initial State]
        
        LD1 --> LD2
        LD2 --> LD3
        LD3 --> LD4
    end
    
    LD4 --> CheckPending{Sync Pendiente?}
    
    CheckPending -->|Sí| DoSync[Ejecutar Sync]
    CheckPending -->|No| ShowUI[Mostrar UI Principal]
    
    DoSync --> ShowUI
    
    ShowUI --> Ready([App Lista])
    
    style Start fill:#5AC8FA,color:#fff
    style Ready fill:#34C759,color:#fff
    style FL5 fill:#FF9500,color:#fff
    style DoSync fill:#FF9500,color:#fff
```

### Flujo Completo de Agregar Transacción

```mermaid
flowchart TD
    Start([Usuario tap '+']) --> ShowForm[Mostrar TransactionFormView]
    
    ShowForm --> FormFields{Usuario completa campos}
    
    subgraph FormInputFlow["Entrada de Datos"]
        F1[Seleccionar Categoría]
        F2[Ingresar Monto]
        F3[Seleccionar Fecha]
        F4[Agregar Detalles]
        F5[Seleccionar Tipo]
        
        F1 --> F2
        F2 --> F3
        F3 --> F4
        F4 --> F5
    end
    
    FormFields --> F1
    F5 --> TapSave[Usuario tap 'Guardar']
    
    TapSave --> Validate{Validar Datos}
    
    Validate -->|Invalid| ShowError[Mostrar Error]
    ShowError --> FormFields
    
    Validate -->|Valid| CreateTransaction[Crear Transaction Object]
    
    CreateTransaction --> VM1
    
    subgraph VMLayerFlow["ViewModel Layer"]
        VM1[TransactionViewModel]
        VM2[Validar negocio]
        VM3[Llamar DataService]
        
        VM1 --> VM2
        VM2 --> VM3
    end
    
    VM3 --> S1
    
    subgraph ServiceLayerFlow["Service Layer"]
        S1[DataService.addTransaction]
        S2[Insert en ModelContext]
        S3[Save Context]
        S4{Save Success?}
        
        S1 --> S2
        S2 --> S3
        S3 --> S4
    end
    
    S4 -->|Error| HandleError[Manejar Error]
    HandleError --> ShowErrorAlert[Alert al Usuario]
    ShowErrorAlert --> FormFields
    
    S4 -->|Success| UpdateLocal[Actualizar SwiftData Local]
    
    UpdateLocal --> TriggerSync{iCloud Enabled?}
    
    TriggerSync -->|Sí| QueueSync[Queue para CloudKit Sync]
    TriggerSync -->|No| SkipSync[Skip Sync]
    
    QueueSync --> BackgroundSync[Background Sync Task]
    
    subgraph CloudKitSyncFlow["CloudKit Sync"]
        CK1[Crear CKRecord]
        CK2[Upload a CloudKit]
        CK3{Upload Success?}
        CK4[Marcar como Synced]
        CK5[Retry Queue]
        
        CK1 --> CK2
        CK2 --> CK3
        CK3 -->|Sí| CK4
        CK3 -->|No| CK5
    end
    
    BackgroundSync --> CK1
    
    QueueSync --> UpdateUI[Actualizar UI]
    SkipSync --> UpdateUI
    CK4 --> NotifyDevices[Notificar otros dispositivos]
    
    UpdateUI --> RecalculateBalance[Recalcular Balance]
    RecalculateBalance --> RefreshList[Refresh Transaction List]
    RefreshList --> UpdateDashboard[Actualizar Dashboard Stats]
    UpdateDashboard --> DismissForm[Dismiss Form]
    
    DismissForm --> ShowSuccess[Mostrar Success Toast]
    ShowSuccess --> End([Transacción Guardada])
    
    NotifyDevices -.Push Notification.-> OtherDevices[(Otros Dispositivos)]
    
    style Start fill:#5AC8FA,color:#fff
    style End fill:#34C759,color:#fff
    style ShowError fill:#FF3B30,color:#fff
    style ShowErrorAlert fill:#FF3B30,color:#fff
    style QueueSync fill:#FF9500,color:#fff
    style NotifyDevices fill:#5AC8FA,color:#fff
```

### Flujo de Cálculo de Presupuesto

```mermaid
flowchart TD
    Trigger([Trigger: Usuario cambia año/mes]) --> FetchData[Fetch BudgetEntries]
    
    FetchData --> CheckCache{Cache Valid?}
    
    CheckCache -->|Sí| ReturnCached[Return Cached Result]
    CheckCache -->|No| C1
    
    subgraph CalculationFlow["Proceso de Cálculo"]
        C1[Filtrar por Año/Mes]
        C2[Agrupar por CategoryType]
        C3[Calcular por Categoría]
        C4[Sumar Totales]
        
        subgraph ByCategoryFlow["Por Categoría"]
            CC1[Income Categories]
            CC2[Expense Categories]
            CC3[Savings Categories]
            
            CC1 --> Sum1[Σ Planned Amounts]
            CC2 --> Sum2[Σ Planned Amounts]
            CC3 --> Sum3[Σ Planned Amounts]
        end
        
        C1 --> C2
        C2 --> C3
        C3 --> CC1
        C3 --> CC2
        C3 --> CC3
        Sum1 --> C4
        Sum2 --> C4
        Sum3 --> C4
    end
    
    C4 --> B1
    
    subgraph BalanceCalcFlow["Balance = Income - Expenses - Savings"]
        B1[Total Income]
        B2[Total Expenses]
        B3[Total Savings]
        B4[Balance = B1 - B2 - B3]
        
        B1 --> B4
        B2 --> B4
        B3 --> B4
    end
    
    B4 --> UpdateCache[Actualizar Cache]
    UpdateCache --> ReturnResult[Return Result]
    
    ReturnCached --> UpdateVM[Update ViewModel State]
    ReturnResult --> UpdateVM
    
    UpdateVM --> NotifyViews[Notify Views]
    NotifyViews --> RenderUI[Re-render UI]
    
    RenderUI --> CheckActuals{Calcular Actuals?}
    
    CheckActuals -->|Sí| FetchTransactions[Fetch Transactions]
    CheckActuals -->|No| Done([Completado])
    
    subgraph ActualsCalcFlow["Cálculo de Actuals"]
        A1[Filtrar Transactions por período]
        A2[Agrupar por Categoría]
        A3[Sumar montos por categoría]
        A4[Actualizar BudgetEntry.actualAmount]
        
        A1 --> A2
        A2 --> A3
        A3 --> A4
    end
    
    FetchTransactions --> A1
    A4 --> V1
    
    subgraph VarianceFlow["Varianza = Actual - Planned"]
        V1{Actual > Planned?}
        V2[Over Budget]
        V3[Under Budget]
        V4[On Target]
        
        V1 -->|Sí| V2
        V1 -->|No| V3
        V1 -->|Equal| V4
    end
    
    V2 --> UpdateIndicators[Actualizar Indicadores UI]
    V3 --> UpdateIndicators
    V4 --> UpdateIndicators
    UpdateIndicators --> Done
    
    style Trigger fill:#5AC8FA,color:#fff
    style Done fill:#34C759,color:#fff
    style ReturnCached fill:#FF9500,color:#fff
    style V2 fill:#FF3B30,color:#fff
    style V4 fill:#34C759,color:#fff
```

### Flujo de Sincronización de Datos

```mermaid
flowchart TD
    Start([Inicio Sync]) --> DetermineMode{Modo Sync}
    
    DetermineMode -->|Manual| ManualSync[Sync Manual]
    DetermineMode -->|Background| BackgroundSync[Sync Background]
    DetermineMode -->|On Launch| LaunchSync[Sync al Inicio]
    
    ManualSync --> CheckConnection{Red disponible?}
    BackgroundSync --> CheckConnection
    LaunchSync --> CheckConnection
    
    CheckConnection -->|No| QueueOffline[Queue Offline]
    QueueOffline --> ShowOfflineMode[Modo Offline]
    ShowOfflineMode --> End([Sync Pausado])
    
    CheckConnection -->|Sí| CheckiCloud{iCloud Status?}
    
    CheckiCloud -->|Not Signed In| ShowAlert[Alert: iCloud requerido]
    ShowAlert --> End
    
    CheckiCloud -->|Signed In| FetchToken[Obtener CKServerChangeToken]
    
    FetchToken --> HasChanges{Hay cambios?}
    
    HasChanges -->|No| NoSync[Sin cambios]
    NoSync --> UpdateLastSync[Actualizar lastSyncDate]
    UpdateLastSync --> End
    
    HasChanges -->|Sí| DetermineDirection{Dirección}
    
    subgraph UploadFlow["Upload Local → Cloud"]
        U1[Obtener cambios locales]
        U2[Crear CKRecords]
        U3[Batch Upload]
        U4{Upload Success?}
        U5[Marcar como Synced]
        U6[Retry Queue]
        
        U1 --> U2
        U2 --> U3
        U3 --> U4
        U4 -->|Sí| U5
        U4 -->|No| U6
    end
    
    subgraph DownloadFlow["Download Cloud → Local"]
        D1[Fetch CKRecords]
        D2[Convertir a Models]
        D3[Check Conflicts]
        D4{Conflicto?}
        D5[Resolver Conflicto]
        D6[Merge Directo]
        D7[Insertar/Update Local]
        
        D1 --> D2
        D2 --> D3
        D3 --> D4
        D4 -->|Sí| D5
        D4 -->|No| D6
        D5 --> D7
        D6 --> D7
    end
    
    DetermineDirection -->|Local más reciente| U1
    DetermineDirection -->|Remote más reciente| D1
    DetermineDirection -->|Bidireccional| Both[Upload + Download]
    
    Both --> U1
    U5 --> CheckDownload{Descargar también?}
    CheckDownload -->|Sí| D1
    CheckDownload -->|No| Complete[Completar Sync]
    
    D7 --> N1
    
    subgraph NotificationsFlow["Notificaciones"]
        N1[Invalidar Cache]
        N2[Refresh ViewModels]
        N3[Update UI]
        N4[Notificar otros dispositivos]
        
        N1 --> N2
        N2 --> N3
        N3 --> N4
    end
    
    N4 --> Complete
    
    Complete --> UpdateToken[Guardar nuevo ChangeToken]
    UpdateToken --> UpdateLastSync
    
    style Start fill:#5AC8FA,color:#fff
    style End fill:#34C759,color:#fff
    style ShowOfflineMode fill:#FF9500,color:#fff
    style ShowAlert fill:#FF3B30,color:#fff
    style D5 fill:#FF9500,color:#fff
```

### Diagramas de Manejo de Errores

Para mejor claridad, el manejo de errores se divide en 6 diagramas:

#### 1. Clasificación de Errores y Flujo General

```mermaid
flowchart TB
    Start([⚠️ Error Detectado]) --> Classify{Tipo de Error?}
    
    Classify -->|🌐 Network| NetworkBox[Ver Diagrama 2: Red/CloudKit]
    Classify -->|☁️ CloudKit| NetworkBox
    Classify -->|💾 SwiftData| DataBox[Ver Diagrama 3A: Errores de Datos]
    Classify -->|✏️ Validation| ValidationBox[Ver Diagrama 3B y 3C: Validación]
    Classify -->|🔐 Permission| PermBox[Errores de Permisos]
    
    PermBox --> PermType{Tipo de Permiso}
    
    PermType -->|🔔| Notif[Notificaciones]
    PermType -->|☁️| iCloud[iCloud]
    PermType -->|👤| Bio[Face ID / Touch ID]
    
    Notif --> RequestN[Solicitar Permiso]
    iCloud --> RequestI[Prompt iCloud Login]
    Bio --> RequestB[Solicitar Biometric]
    
    RequestN --> ToRecovery[Ver Diagrama 4: Recuperación]
    RequestI --> ToRecovery
    RequestB --> ToRecovery
    
    NetworkBox --> ToRecovery
    DataBox --> ToRecovery
    ValidationBox --> ToRecovery
    
    style Start fill:#FF3B30,color:#fff
    style NetworkBox fill:#5AC8FA,color:#fff
    style DataBox fill:#FF9500,color:#fff
    style ValidationBox fill:#34C759,color:#fff
    style PermBox fill:#AF52DE,color:#fff
    style ToRecovery fill:#34C759,color:#fff
```

#### 2. Errores de Red y CloudKit

```mermaid
flowchart TD
    NetworkError([🌐 Error de Red]) --> CheckConn{Red disponible?}
    
    CheckConn -->|❌ No| OfflineMode
    CheckConn -->|⏱️ Timeout| RetryFlow
    CheckConn -->|✅ Sí, pero error| CloudKitCheck
    
    subgraph OfflineMode [" "]
        OMTitle["📴 MODO OFFLINE"]
        OM1[Queue operación para retry]
        OM2[Activar Modo Offline]
        OM3[Mostrar Toast: Sin conexión]
        OM4[Permitir trabajo local]
        
        OMTitle -.-> OM1
        OM1 --> OM2
        OM2 --> OM3
        OM3 --> OM4
    end
    
    subgraph RetryFlow [" "]
        RTTitle["🔄 RETRY CON BACKOFF"]
        RT1[Retry 1: 2 segundos]
        RT2[Retry 2: 4 segundos]
        RT3[Retry 3: 8 segundos]
        RT4[Falló: Modo Offline]
        
        RTTitle -.-> RT1
        RT1 -->|Fallo| RT2
        RT2 -->|Fallo| RT3
        RT3 -->|Fallo| RT4
    end
    
    CloudKitCheck --> CKType{Tipo CloudKit Error}
    
    CKType -->|📦 Quota Exceeded| CKQuota[Alert: Espacio iCloud lleno]
    CKType -->|🔐 Auth Error| CKAuth[Alert: Iniciar sesión iCloud]
    CKType -->|🗂️ Zone Not Found| CKZone[Crear Zone automáticamente]
    CKType -->|⚔️ Conflict| CKConflict[Resolver Conflicto con política]
    
    OM4 --> LogStep[Ver Diagrama 4: Log y Recuperación]
    RT4 --> LogStep
    CKQuota --> LogStep
    CKAuth --> LogStep
    CKZone --> LogStep
    CKConflict --> LogStep
    
    style NetworkError fill:#FF3B30,color:#fff
    style OfflineMode fill:#FF9500,color:#fff
    style OMTitle fill:#CC7000,color:#fff
    style RetryFlow fill:#5AC8FA,color:#fff
    style RTTitle fill:#0077CC,color:#fff
    style LogStep fill:#34C759,color:#fff
```

#### 3A. Errores de Datos (SwiftData)

```mermaid
flowchart TD
    Start([💾 Error de Datos Detectado]) --> Classify{Tipo de Error}
    
    Classify -->|💥 Corrupted Data| CorruptedFlow
    Classify -->|❌ Missing Required| MissingFlow
    Classify -->|🚫 Constraint Violation| ConstraintFlow
    
    subgraph CorruptedFlow [" "]
        CFTitle["💥 DATOS CORRUPTOS"]
        CF1{Puede recuperar?}
        CF2[Buscar en backup local]
        CF3[Buscar en CloudKit]
        CF4[Eliminar dato corrupto]
        CF5[Notificar usuario de pérdida]
        
        CFTitle -.-> CF1
        CF1 -->|Sí| CF2
        CF2 -->|Encontrado| Recovered[✅ Dato recuperado]
        CF2 -->|No encontrado| CF3
        CF3 -->|Encontrado| Recovered
        CF3 -->|No encontrado| CF4
        CF1 -->|No| CF4
        CF4 --> CF5
    end
    
    subgraph MissingFlow [" "]
        MFTitle["❌ DATOS FALTANTES"]
        MF1[Iniciar rollback de transacción]
        MF2[Revertir cambios en memoria]
        MF3[Limpiar estado inconsistente]
        MF4[Log del error]
        MF5[Notificar: Operación cancelada]
        
        MFTitle -.-> MF1
        MF1 --> MF2
        MF2 --> MF3
        MF3 --> MF4
        MF4 --> MF5
    end
    
    subgraph ConstraintFlow [" "]
        ConTitle["🚫 VIOLACIÓN DE RESTRICCIONES"]
        Con1[Identificar constraint violada]
        Con2{Tipo de violación}
        Con3[Unique constraint: ID duplicado]
        Con4[Foreign key: Relación rota]
        Con5[Check constraint: Valor inválido]
        Con6[Rollback + Alert específico]
        
        ConTitle -.-> Con1
        Con1 --> Con2
        Con2 -->|Unique| Con3
        Con2 -->|Foreign Key| Con4
        Con2 -->|Check| Con5
        Con3 --> Con6
        Con4 --> Con6
        Con5 --> Con6
    end
    
    Recovered --> LogSuccess[📝 Log: Recuperación exitosa]
    CF5 --> LogError[📝 Log: Dato perdido]
    MF5 --> LogError
    Con6 --> LogError
    
    LogSuccess --> NextStep[Ver Diagrama 4: Recuperación]
    LogError --> NextStep
    
    style Start fill:#FF3B30,color:#fff
    style CorruptedFlow fill:#FF6B6B,color:#fff
    style CFTitle fill:#CC0000,color:#fff
    style MissingFlow fill:#FF9500,color:#fff
    style MFTitle fill:#CC7000,color:#fff
    style ConstraintFlow fill:#AF52DE,color:#fff
    style ConTitle fill:#8B3FA8,color:#fff
    style Recovered fill:#34C759,color:#fff
    style NextStep fill:#34C759,color:#fff
```

#### 3B. Tipos de Errores de Validación

```mermaid
flowchart TB
    Start([✏️ Error de Validación Detectado]) --> Category{Categoría}
    
    Category -->|📝 Formato| Format
    Category -->|📊 Rango| Range
    Category -->|⚠️ Required| Required
    
    subgraph Format [" "]
        direction TB
        FTitle["📝 ERRORES DE FORMATO"]
        F1["📧 Email: usuario@ejemplo.com"]
        F2["📱 Teléfono: +1-234-567-8900"]
        F3["📅 Fecha: DD/MM/YYYY"]
        F4["🔢 Número: Solo dígitos 0-9"]
        
        FTitle -.-> F1
        F1 --> F2
        F2 --> F3
        F3 --> F4
    end
    
    subgraph Range [" "]
        direction TB
        RTitle["📊 ERRORES DE RANGO"]
        R1["💰 Monto: No puede ser negativo"]
        R2["📆 Fecha: No puede ser futura"]
        R3["📏 Valor: Debe estar entre min-max"]
        R4["📈 Porcentaje: 0% - 100%"]
        
        RTitle -.-> R1
        R1 --> R2
        R2 --> R3
        R3 --> R4
    end
    
    subgraph Required [" "]
        direction TB
        ReqTitle["⚠️ CAMPOS OBLIGATORIOS"]
        Rq1["🏷️ Nombre de categoría"]
        Rq2["💵 Monto de transacción"]
        Rq3["📅 Fecha de transacción"]
        Rq4["📝 Descripción mínima"]
        
        ReqTitle -.-> Rq1
        Rq1 --> Rq2
        Rq2 --> Rq3
        Rq3 --> Rq4
    end
    
    F4 --> ToFeedback[Ver Diagrama 3C: Feedback]
    R4 --> ToFeedback
    Rq4 --> ToFeedback
    
    style Start fill:#FF9500,color:#fff
    style Format fill:#5AC8FA,color:#fff
    style FTitle fill:#0077CC,color:#fff
    style Range fill:#FF9500,color:#fff
    style RTitle fill:#CC7000,color:#fff
    style Required fill:#FF3B30,color:#fff
    style ReqTitle fill:#CC0000,color:#fff
    style ToFeedback fill:#34C759,color:#fff
```

#### 3C. Proceso de Feedback y Corrección

```mermaid
flowchart TD
    Start([Error detectado en campo]) --> ShowError
    
    subgraph ShowError [" "]
        direction TB
        SETitle["🎯 MOSTRAR ERROR AL USUARIO"]
        SE1["1️⃣ Resaltar campo con borde rojo"]
        SE2["2️⃣ Mostrar ícono de error ❌"]
        SE3["3️⃣ Mensaje específico debajo del campo"]
        SE4["4️⃣ Ejemplo de formato correcto"]
        
        SETitle -.-> SE1
        SE1 --> SE2
        SE2 --> SE3
        SE3 --> SE4
    end
    
    SE4 --> DisableAction
    
    subgraph DisableAction [" "]
        direction TB
        DATitle["🚫 BLOQUEAR ACCIÓN"]
        DA1["Deshabilitar botón Guardar"]
        DA2["Mantener otros campos editables"]
        DA3["Permitir navegación"]
        
        DATitle -.-> DA1
        DA1 --> DA2
        DA2 --> DA3
    end
    
    DA3 --> WaitUser[⏳ Esperar acción del usuario]
    
    WaitUser --> UserAction{Usuario actúa}
    
    UserAction -->|✏️ Edita campo| RealTime[Validación en tiempo real]
    UserAction -->|❌ Cancela| Cancel[Descartar cambios]
    UserAction -->|🔙 Sale sin guardar| Cancel
    
    RealTime --> Check{Validar}
    Check -->|❌ Aún inválido| UpdateError[Actualizar mensaje de error]
    Check -->|✅ Ahora válido| RemoveError
    
    UpdateError --> WaitUser
    
    subgraph RemoveError [" "]
        direction TB
        RETitle["✅ QUITAR ERROR"]
        RE1["Quitar borde rojo"]
        RE2["Mostrar ícono de éxito ✓"]
        RE3["Quitar mensaje de error"]
        RE4["Marcar campo como válido"]
        
        RETitle -.-> RE1
        RE1 --> RE2
        RE2 --> RE3
        RE3 --> RE4
    end
    
    RE4 --> CheckAll{Todos los campos válidos?}
    CheckAll -->|❌ No| StillWaiting[Otros campos con error]
    CheckAll -->|✅ Sí| EnableSave
    
    StillWaiting --> WaitUser
    
    subgraph EnableSave [" "]
        direction TB
        ESTitle["🎉 HABILITAR GUARDADO"]
        ES1["Habilitar botón Guardar"]
        ES2["Cambiar color a verde"]
        ES3["Animación sutil de confirmación"]
        
        ESTitle -.-> ES1
        ES1 --> ES2
        ES2 --> ES3
    end
    
    ES3 --> ReadyToSave([✅ Listo para guardar])
    Cancel --> Cancelled([❌ Operación cancelada])
    
    style Start fill:#FF9500,color:#fff
    style ShowError fill:#FF3B30,color:#fff
    style SETitle fill:#CC0000,color:#fff
    style DisableAction fill:#8E8E93,color:#fff
    style DATitle fill:#6C6C70,color:#fff
    style RemoveError fill:#34C759,color:#fff
    style RETitle fill:#2D7A2D,color:#fff
    style EnableSave fill:#34C759,color:#fff
    style ESTitle fill:#2D7A2D,color:#fff
    style ReadyToSave fill:#34C759,color:#fff
    style Cancelled fill:#8E8E93,color:#fff
    style RealTime fill:#5AC8FA,color:#fff
```

#### 4. Recuperación, Logging y Manejo Final

```mermaid
flowchart TD
    ErrorOccurred([Error procesado]) --> LogError[📝 Log Error]
    
    LogError --> LogType{Severidad}
    
    LogType -->|ℹ️ Info| LocalLog[Log local únicamente]
    LogType -->|⚠️ Warning| LocalLog
    LogType -->|❌ Error| Analytics[Log + Analytics]
    LogType -->|💥 Fatal| Analytics
    
    Analytics --> SendReport[Enviar a Analytics Service]
    
    LocalLog --> NotifyUser
    SendReport --> NotifyUser
    
    subgraph NotifyUser [" "]
        NUTitle["👤 NOTIFICAR USUARIO"]
        NU1{Error visible?}
        NU2[Toast mensaje]
        NU3[Alert dialog]
        NU4[Error inline]
        NU5[No mostrar nada]
        
        NUTitle -.-> NU1
        NU1 -->|Info/Warning| NU2
        NU1 -->|Error| NU3
        NU1 -->|Validation| NU4
        NU1 -->|Background| NU5
    end
    
    NU2 --> CheckRecovery
    NU3 --> CheckRecovery
    NU4 --> UserCanFix([✅ Usuario corrige])
    NU5 --> CheckRecovery
    
    subgraph CheckRecovery [" "]
        CRTitle["🔧 ESTRATEGIA DE RECUPERACIÓN"]
        CR1{Recuperable?}
        CR2[Reintentar operación]
        CR3[Modo Offline]
        CR4[Recuperar desde cache]
        CR5[Error fatal]
        
        CRTitle -.-> CR1
        CR1 -->|Retry| CR2
        CR1 -->|Offline| CR3
        CR1 -->|Cache| CR4
        CR1 -->|No| CR5
    end
    
    CR2 --> Success{Éxito?}
    Success -->|✅ Sí| Complete([✅ Operación Completa])
    Success -->|❌ No| CR5
    
    CR3 --> Complete
    CR4 --> Complete
    
    CR5 --> FatalFlow{Opciones}
    FatalFlow -->|🔄 Reset| ResetApp[Reset datos de la app]
    FatalFlow -->|📞 Contacto| ContactSupport[Mostrar contacto soporte]
    FatalFlow -->|🚪 Salir| CloseApp[Cerrar aplicación]
    
    ResetApp --> Restart([🔄 Reiniciar App])
    ContactSupport --> CloseApp
    
    style ErrorOccurred fill:#5AC8FA,color:#fff
    style NotifyUser fill:#FF9500,color:#fff
    style NUTitle fill:#CC7000,color:#fff
    style CheckRecovery fill:#AF52DE,color:#fff
    style CRTitle fill:#8B3FA8,color:#fff
    style Complete fill:#34C759,color:#fff
    style CR5 fill:#FF3B30,color:#fff
    style CloseApp fill:#8E8E93,color:#fff
    style Restart fill:#34C759,color:#fff
    style UserCanFix fill:#34C759,color:#fff
```

### Diagramas de State Machine de la Aplicación

Para mejor comprensión, el state machine se divide en 3 diagramas:

#### 1. Ciclo de Vida de Inicio de la App

```mermaid
stateDiagram-v2
    [*] --> NotLaunched: App Cerrada
    
    NotLaunched --> Launching: 🚀 Usuario abre app
    
    Launching --> CheckingFirstLaunch: Verificar instalación
    
    CheckingFirstLaunch --> FirstTimeSetup: Primera vez
    CheckingFirstLaunch --> LoadingData: Usuario recurrente
    
    state FirstTimeSetup {
        [*] --> CreateCategories
        CreateCategories --> SetupCloudKit: Crear categorías default
        SetupCloudKit --> ShowOnboarding: Configurar CloudKit
        ShowOnboarding --> [*]: Mostrar tutorial
    }
    
    FirstTimeSetup --> LoadingData: Setup completo
    
    state LoadingData {
        [*] --> LoadLocal
        LoadLocal --> ValidateData: Cargar desde SwiftData
        ValidateData --> [*]: Validar integridad
    }
    
    LoadingData --> CheckingiCloud: Datos cargados
    
    CheckingiCloud --> SyncInProgress: ☁️ iCloud disponible
    CheckingiCloud --> Ready: 📴 iCloud no disponible
    
    state SyncInProgress {
        [*] --> UploadChanges
        UploadChanges --> DownloadChanges: Upload local
        DownloadChanges --> ResolveConflicts: Download remoto
        ResolveConflicts --> [*]: Aplicar política
    }
    
    SyncInProgress --> Ready: ✅ Sync completo
    SyncInProgress --> SyncError: ❌ Sync falló
    
    state SyncError {
        [*] --> ShowError
        ShowError --> OfferRetry: Notificar usuario
        OfferRetry --> [*]: Continuar offline o retry
    }
    
    SyncError --> Ready: Continuar offline
    SyncError --> SyncInProgress: 🔄 Retry
    
    Ready --> AppReady: 🎉 App lista para usar
    
    AppReady --> [*]: Usuario cierra app
```

#### 2. Estados de Navegación y Uso (Estado Ready)

```mermaid
stateDiagram-v2
    [*] --> Idle: App lista
    
    Idle --> BudgetView: 📊 Ver Presupuesto
    Idle --> TrackingView: 💰 Ver Transacciones
    Idle --> DashboardView: 📈 Ver Dashboard
    Idle --> SettingsView: ⚙️ Ver Configuración
    
    state BudgetView {
        [*] --> Viewing
        Viewing --> EditingBudget: Editar
        EditingBudget --> SavingBudget: Guardar cambios
        SavingBudget --> [*]: Guardado
    }
    
    state TrackingView {
        [*] --> ViewingList
        ViewingList --> AddingTransaction: + Nueva transacción
        ViewingList --> EditingTransaction: Editar existente
        AddingTransaction --> SavingTransaction: Guardar
        EditingTransaction --> SavingTransaction: Guardar cambios
        SavingTransaction --> [*]: Guardado
    }
    
    state DashboardView {
        [*] --> ViewingCharts
        ViewingCharts --> FilteringData: Aplicar filtros
        ViewingCharts --> ExportingData: 📤 Exportar
        FilteringData --> ViewingCharts: Actualizar
        ExportingData --> GeneratingFile: Generar JSON/CSV
        GeneratingFile --> [*]: Descarga lista
    }
    
    state SettingsView {
        [*] --> ViewingSettings
        ViewingSettings --> ChangingLanguage: 🌍 Cambiar idioma
        ViewingSettings --> ConfiguringSync: ☁️ Config sync
        ViewingSettings --> ManagingAccount: 👤 Cuenta
        ChangingLanguage --> SavingSettings: Guardar
        ConfiguringSync --> SavingSettings: Guardar
        ManagingAccount --> SavingSettings: Guardar
        SavingSettings --> [*]: Aplicado
    }
    
    BudgetView --> Idle: ← Volver
    TrackingView --> Idle: ← Volver
    DashboardView --> Idle: ← Volver
    SettingsView --> Idle: ← Volver
    
    SavingBudget --> TriggerSync: Sincronizar
    SavingTransaction --> TriggerSync: Sincronizar
    SavingSettings --> TriggerSync: Sincronizar
    
    TriggerSync --> Idle: Sync en background
```

#### 3. Estados de Ciclo de Vida del Sistema (Background/Foreground)

```mermaid
stateDiagram-v2
    [*] --> Active: App en uso
    
    state Active {
        [*] --> UserInteracting
        
        state UserInteracting {
            [*] --> ViewingData
            ViewingData --> EditingData: Usuario edita
            EditingData --> SavingData: Usuario guarda
            SavingData --> ViewingData: Completado
        }
        
        UserInteracting --> BackgroundTasks: Tareas automáticas
        
        state BackgroundTasks {
            [*] --> MonitoringSync
            MonitoringSync --> PerformingSync: ⏱️ Timer 15 min
            MonitoringSync --> CacheMaintenance: 🧹 Limpieza cache
            MonitoringSync --> AnalyticsUpload: 📊 Subir analytics
            
            PerformingSync --> MonitoringSync: Completado
            CacheMaintenance --> MonitoringSync: Completado
            AnalyticsUpload --> MonitoringSync: Completado
        }
        
        BackgroundTasks --> UserInteracting: Continuar
    }
    
    Active --> Inactive: 📲 Home button / Switch app
    
    state Inactive {
        [*] --> SaveState
        SaveState --> FreezingUI: Guardar estado actual
        FreezingUI --> [*]: UI congelada
    }
    
    Inactive --> Active: 🔙 Usuario regresa
    Inactive --> Background: 3 segundos sin actividad
    
    state Background {
        [*] --> CompletingTasks
        CompletingTasks --> CleanupMemory: Finalizar operaciones
        CleanupMemory --> [*]: Liberar memoria
    }
    
    Background --> Suspended: 🔒 OS suspende
    Background --> Active: Usuario regresa rápido
    
    state Suspended {
        [*] --> FrozenInMemory
        note right of FrozenInMemory
            App en memoria pero sin ejecutar
            Puede ser terminada en cualquier momento
        end note
    }
    
    Suspended --> Background: OS resume
    Suspended --> Terminated: 💀 OS termina proceso
    
    state Terminated {
        [*] --> CleaningUp
        CleaningUp --> ReleasingResources: Cleanup final
        ReleasingResources --> [*]: Proceso terminado
    }
    
    Terminated --> [*]: App cerrada
    
    Active --> Terminated: Usuario fuerza cierre
```

---

## Views Principales

### iOS/iPadOS

#### BudgetPlanningView
Vista principal del presupuesto con grid mensual y gestión de categorías.

```swift
import SwiftUI

struct BudgetPlanningView: View {
    @Environment(\.modelContext) private var modelContext
    @State private var viewModel: BudgetViewModel
    @State private var selectedYear: Int = Calendar.current.component(.year, from: Date())
    @State private var showingAddCategory = false
    
    var body: some View {
        NavigationStack {
            VStack {
                // Year selector
                yearSelector
                
                // Monthly grid
                MonthlyGridView(
                    viewModel: viewModel,
                    selectedYear: selectedYear
                )
            }
            .navigationTitle("Budget Planning")
            .toolbar {
                ToolbarItem(placement: .primaryAction) {
                    Button("Add Category", systemImage: "plus") {
                        showingAddCategory = true
                    }
                }
            }
            .sheet(isPresented: $showingAddCategory) {
                AddCategoryView(viewModel: viewModel)
            }
        }
    }
    
    private var yearSelector: some View {
        Picker("Year", selection: $selectedYear) {
            ForEach(2020...2030, id: \.self) { year in
                Text(String(year)).tag(year)
            }
        }
        .pickerStyle(.menu)
    }
}
```

#### TrackingListView
Lista de transacciones con filtros y búsqueda.

```swift
import SwiftUI

struct TrackingListView: View {
    @Environment(\.modelContext) private var modelContext
    @State private var viewModel: TransactionViewModel
    @State private var showingAddTransaction = false
    @State private var searchText = ""
    
    var body: some View {
        NavigationStack {
            List {
                // Balance header
                balanceSection
                
                // Transactions list
                ForEach(viewModel.filteredTransactions) { transaction in
                    TransactionRowView(transaction: transaction)
                        .swipeActions(edge: .trailing, allowsFullSwipe: true) {
                            Button("Delete", role: .destructive) {
                                Task {
                                    try? await viewModel.deleteTransaction(transaction)
                                }
                            }
                        }
                }
            }
            .searchable(text: $searchText)
            .navigationTitle("Tracking")
            .toolbar {
                ToolbarItem(placement: .primaryAction) {
                    Button("Add Transaction", systemImage: "plus.circle.fill") {
                        showingAddTransaction = true
                    }
                }
            }
            .sheet(isPresented: $showingAddTransaction) {
                TransactionFormView(viewModel: viewModel)
            }
        }
    }
    
    private var balanceSection: some View {
        Section {
            HStack {
                Text("Current Balance")
                    .font(.headline)
                Spacer()
                Text(viewModel.currentBalance, format: .currency(code: "USD"))
                    .font(.title2)
                    .bold()
            }
        }
    }
}
```

#### DashboardView
Dashboard con métricas y gráficos usando Swift Charts.

```swift
import SwiftUI
import Charts

struct DashboardView: View {
    @Environment(\.modelContext) private var modelContext
    @State private var viewModel: DashboardViewModel
    @State private var selectedPeriod: DashboardViewModel.Period = .totalYear
    
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 20) {
                    // Period selector
                    periodSelector
                    
                    // Metrics cards
                    MetricsCardsView(viewModel: viewModel)
                    
                    // Charts
                    chartsSection
                }
                .padding()
            }
            .navigationTitle("Dashboard")
        }
    }
    
    private var periodSelector: some View {
        Picker("Period", selection: $selectedPeriod) {
            Text("Total Year").tag(DashboardViewModel.Period.totalYear)
            Text("Q1").tag(DashboardViewModel.Period.q1)
            Text("Q2").tag(DashboardViewModel.Period.q2)
            Text("Q3").tag(DashboardViewModel.Period.q3)
            Text("Q4").tag(DashboardViewModel.Period.q4)
        }
        .pickerStyle(.segmented)
    }
    
    private var chartsSection: some View {
        VStack(spacing: 30) {
            // Monthly Income vs Expenses
            MonthlyComparisonChart(data: viewModel.monthlyIncomeVsExpensesData())
            
            // Expense Breakdown
            ExpenseBreakdownChart(data: viewModel.expenseBreakdownData())
            
            // Savings Progress
            SavingsProgressChart(data: viewModel.savingsProgressData())
            
            // Annual Comparison
            AnnualComparisonChart(data: viewModel.annualComparisonData())
        }
    }
}
```

### macOS

#### BudgetPlanningView (Mac)
Vista principal con sidebar y grid estilo spreadsheet.

```swift
import SwiftUI

struct BudgetPlanningView: View {
    @Environment(\.modelContext) private var modelContext
    @State private var viewModel: BudgetViewModel
    @State private var selectedCategory: Category?
    
    var body: some View {
        NavigationSplitView {
            // Sidebar
            SidebarView(
                categories: viewModel.categories,
                selection: $selectedCategory
            )
        } detail: {
            // Main content
            if let category = selectedCategory {
                SpreadsheetGridView(
                    viewModel: viewModel,
                    category: category
                )
            } else {
                Text("Select a category")
                    .foregroundStyle(.secondary)
            }
        }
        .toolbar {
            ToolbarItemGroup {
                Button("Add Category", systemImage: "plus") {
                    // Add category
                }
                Button("Export", systemImage: "square.and.arrow.up") {
                    // Export to CSV
                }
            }
        }
    }
}
```

---

## Swift Charts Implementation

### 1. Monthly Income vs Expenses (Column Chart)

```swift
import SwiftUI
import Charts

struct MonthlyComparisonChart: View {
    let data: [(month: String, income: Decimal, expenses: Decimal)]
    
    var body: some View {
        VStack(alignment: .leading) {
            Text("Monthly Income vs Expenses")
                .font(.headline)
            
            Chart {
                ForEach(data, id: \.month) { item in
                    BarMark(
                        x: .value("Month", item.month),
                        y: .value("Income", item.income)
                    )
                    .foregroundStyle(Color.green)
                    .position(by: .value("Type", "Income"))
                    
                    BarMark(
                        x: .value("Month", item.month),
                        y: .value("Expenses", item.expenses)
                    )
                    .foregroundStyle(Color.red)
                    .position(by: .value("Type", "Expenses"))
                }
            }
            .chartLegend(position: .bottom)
            .frame(height: 300)
        }
        .padding()
        .background(Color(.systemBackground))
        .cornerRadius(12)
        .shadow(radius: 2)
    }
}
```

### 2. Expense Breakdown (Donut Chart)

```swift
import SwiftUI
import Charts

struct ExpenseBreakdownChart: View {
    let data: [(category: String, amount: Decimal)]
    
    var body: some View {
        VStack(alignment: .leading) {
            Text("Expense Breakdown")
                .font(.headline)
            
            Chart(data, id: \.category) { item in
                SectorMark(
                    angle: .value("Amount", item.amount),
                    innerRadius: .ratio(0.6),
                    angularInset: 1.5
                )
                .foregroundStyle(by: .value("Category", item.category))
                .cornerRadius(5)
            }
            .frame(height: 300)
        }
        .padding()
        .background(Color(.systemBackground))
        .cornerRadius(12)
        .shadow(radius: 2)
    }
}
```

### 3. Savings Progress (Line Chart)

```swift
import SwiftUI
import Charts

struct SavingsProgressChart: View {
    let data: [(month: String, amount: Decimal)]
    
    var body: some View {
        VStack(alignment: .leading) {
            Text("Savings Progress")
                .font(.headline)
            
            Chart {
                ForEach(data, id: \.month) { item in
                    LineMark(
                        x: .value("Month", item.month),
                        y: .value("Savings", item.amount)
                    )
                    .interpolationMethod(.catmullRom)
                    .foregroundStyle(Color.blue)
                    
                    AreaMark(
                        x: .value("Month", item.month),
                        y: .value("Savings", item.amount)
                    )
                    .interpolationMethod(.catmullRom)
                    .foregroundStyle(Color.blue.opacity(0.2))
                }
            }
            .frame(height: 300)
        }
        .padding()
        .background(Color(.systemBackground))
        .cornerRadius(12)
        .shadow(radius: 2)
    }
}
```

### 4. Annual Comparison (Grouped Bar Chart)

```swift
import SwiftUI
import Charts

struct AnnualComparisonChart: View {
    let data: [(year: Int, income: Decimal, expenses: Decimal, savings: Decimal)]
    
    var body: some View {
        VStack(alignment: .leading) {
            Text("Annual Comparison")
                .font(.headline)
            
            Chart {
                ForEach(data, id: \.year) { item in
                    BarMark(
                        x: .value("Year", String(item.year)),
                        y: .value("Amount", item.income)
                    )
                    .foregroundStyle(by: .value("Type", "Income"))
                    
                    BarMark(
                        x: .value("Year", String(item.year)),
                        y: .value("Amount", item.expenses)
                    )
                    .foregroundStyle(by: .value("Type", "Expenses"))
                    
                    BarMark(
                        x: .value("Year", String(item.year)),
                        y: .value("Amount", item.savings)
                    )
                    .foregroundStyle(by: .value("Type", "Savings"))
                }
            }
            .chartForegroundStyleScale([
                "Income": .green,
                "Expenses": .red,
                "Savings": .blue
            ])
            .frame(height: 300)
        }
        .padding()
        .background(Color(.systemBackground))
        .cornerRadius(12)
        .shadow(radius: 2)
    }
}
```

---

## CloudKit Sync Strategy

### Diagrama de Sincronización CloudKit

```mermaid
flowchart TB
    subgraph "iPhone"
        iPhoneApp[BudgetApp]
        iPhoneSD[("SwiftData Local")]
    end
    
    subgraph "iPad"
        iPadApp[BudgetApp]
        iPadSD[("SwiftData Local")]
    end
    
    subgraph "Mac"
        MacApp[BudgetApp]
        MacSD[("SwiftData Local")]
    end
    
    subgraph "iCloud"
        CKContainer["CloudKit Container (iCloud.com.tudominio.BudgetApp)"]
        PrivateDB[(Private Database)]
        
        subgraph "Record Zones"
            CategoryZone[Category Records]
            BudgetZone[BudgetEntry Records]
            TransactionZone[Transaction Records]
            SettingsZone[Settings Records]
        end
    end
    
    iPhoneApp -->|Write| iPhoneSD
    iPhoneSD <-->|Sync| CKContainer
    
    iPadApp -->|Write| iPadSD
    iPadSD <-->|Sync| CKContainer
    
    MacApp -->|Write| MacSD
    MacSD <-->|Sync| CKContainer
    
    CKContainer --> PrivateDB
    PrivateDB --> CategoryZone
    PrivateDB --> BudgetZone
    PrivateDB --> TransactionZone
    PrivateDB --> SettingsZone
    
    CategoryZone -.Push Notification.-> iPhoneSD
    CategoryZone -.Push Notification.-> iPadSD
    CategoryZone -.Push Notification.-> MacSD
    
    style iPhoneApp fill:#007AFF,color:#fff
    style iPadApp fill:#007AFF,color:#fff
    style MacApp fill:#007AFF,color:#fff
    style CKContainer fill:#5AC8FA,color:#fff
    style PrivateDB fill:#FF9500,color:#fff
```

### Diagrama de Resolución de Conflictos

```mermaid
flowchart TD
    Start([Local Change Detected]) --> HasRemote{"Remote Change Exists?"}
    
    HasRemote -->|No| DirectSync[Direct Sync to CloudKit]
    DirectSync --> Done([Complete])
    
    HasRemote -->|Yes| CompareTimestamp{"Compare Timestamps"}
    
    CompareTimestamp -->|Local Newer| CheckType1{Record Type?}
    CompareTimestamp -->|Remote Newer| CheckType2{Record Type?}
    CompareTimestamp -->|Same Time| CheckType3{Record Type?}
    
    CheckType1 -->|Transaction| Merge1["Merge Both (Append-Only)"]
    CheckType1 -->|Settings| LocalWins1["Local Wins (Last-Write-Wins)"]
    CheckType1 -->|BudgetEntry| UserPrompt1["Prompt User (Choose Version)"]
    CheckType1 -->|Category| LocalWins2["Local Wins (With Timestamp)"]
    
    CheckType2 -->|Transaction| Merge2["Merge Both (Append-Only)"]
    CheckType2 -->|Settings| RemoteWins1["Remote Wins (Last-Write-Wins)"]
    CheckType2 -->|BudgetEntry| UserPrompt2["Prompt User (Choose Version)"]
    CheckType2 -->|Category| RemoteWins2["Remote Wins (With Timestamp)"]
    
    CheckType3 -->|Any| UseDeviceID{"Compare Device ID"}
    UseDeviceID -->|Higher ID| LocalWins3[Local Wins]
    UseDeviceID -->|Lower ID| RemoteWins3[Remote Wins]
    
    Merge1 --> Sync1[Sync Merged]
    LocalWins1 --> Sync2[Sync Local]
    RemoteWins1 --> Sync3[Apply Remote]
    UserPrompt1 --> UserDecision{User Choice}
    UserPrompt2 --> UserDecision
    LocalWins2 --> Sync2
    RemoteWins2 --> Sync3
    LocalWins3 --> Sync2
    RemoteWins3 --> Sync3
    
    UserDecision -->|Keep Local| Sync2
    UserDecision -->|Keep Remote| Sync3
    UserDecision -->|Merge| Merge2
    
    Sync1 --> Done
    Sync2 --> Done
    Sync3 --> Done
    Merge2 --> Done
    
    style Start fill:#5AC8FA,color:#fff
    style Done fill:#34C759,color:#fff
    style UserPrompt1 fill:#FF9500,color:#fff
    style UserPrompt2 fill:#FF9500,color:#fff
    style Merge1 fill:#34C759,color:#fff
    style Merge2 fill:#34C759,color:#fff
```

### CloudKit Container Setup

1. **Private Database**: para datos del usuario
2. **Record Types**: Category, BudgetEntry, Transaction, Settings
3. **CKSyncEngine**: iOS 17+ para sync automático

### CloudSyncService

```swift
import Foundation
import CloudKit
import SwiftData

@Observable
class CloudSyncService {
    private let container: CKContainer
    private let privateDatabase: CKDatabase
    private let modelContext: ModelContext
    
    init(modelContext: ModelContext) {
        self.modelContext = modelContext
        self.container = CKContainer(identifier: "iCloud.com.tudominio.BudgetApp")
        self.privateDatabase = container.privateCloudDatabase
    }
    
    // Sync operations
    func syncToCloud() async throws {
        // Upload local changes to CloudKit
    }
    
    func syncFromCloud() async throws {
        // Download remote changes from CloudKit
    }
    
    func handleConflicts() async throws {
        // Resolve sync conflicts
    }
    
    func observeRemoteChanges() {
        // Listen for remote changes
    }
    
    // Helper methods
    private func createRecord(from category: Category) -> CKRecord
    private func updateCategory(_ category: Category, from record: CKRecord)
}
```

### Conflict Resolution Strategy

- **Settings**: Last-write-wins
- **Transactions**: Merge (append-only, no conflicts)
- **Budget Entries**: User prompt para resolver conflictos
- **Categories**: Last-write-wins con timestamp

---

## Rendimiento y Optimización

### Análisis de Performance Esperado

#### SwiftData vs Core Data

**Ventajas de SwiftData (iOS 17+)**:
- **Menos boilerplate**: 60-70% menos código que Core Data
- **Type-safe queries**: Compilador verifica queries en tiempo de compilación
- **Mejor integración SwiftUI**: Actualizaciones automáticas con @Query
- **Performance**: Similar a Core Data (mismo motor subyacente SQLite)
- **Memory footprint**: ~15% menor que Core Data equivalente

**Benchmarks Esperados**:
- Insert 1000 transacciones: ~50-80ms
- Query con filtros complejos: ~5-15ms
- Fetch categorías (< 100): <5ms
- Sync a CloudKit: Depende de red, ~200ms-2s por batch

#### Swift Charts Performance

**Optimización**:
- Render de gráficos: 60fps garantizado para < 500 data points
- Para datasets grandes (>1000 points): Usar sampling o aggregation
- Charts usa Metal rendering: GPU-accelerated

**Memoria**:
- Chart con 100 data points: ~2-3MB RAM
- Chart con 500 data points: ~8-10MB RAM
- Recomendación: Limitar a 365 puntos máximo (1 año de datos diarios)

### Optimizaciones Implementadas

#### 1. Indexing en SwiftData

```swift
// Category.swift - Índices para búsquedas rápidas
@Model
class Category {
    @Attribute(.unique) var id: UUID
    var name: String
    
    // Índice compuesto para búsquedas por tipo
    @Attribute(.indexed) var type: CategoryType
    @Attribute(.indexed) var order: Int
    
    // ... resto del modelo
}

// BudgetEntry.swift - Índices para queries de dashboard
@Model
class BudgetEntry {
    @Attribute(.unique) var id: UUID
    
    // Índices para filtrado rápido por año/mes
    @Attribute(.indexed) var year: Int
    @Attribute(.indexed) var month: Int
    @Attribute(.indexed) var modifiedAt: Date
    
    // ... resto del modelo
}

// Transaction.swift - Índices críticos para performance
@Model
class Transaction {
    @Attribute(.unique) var id: UUID
    
    // Índices compuestos para queries complejas
    @Attribute(.indexed) var date: Date
    @Attribute(.indexed) var type: TransactionType
    @Attribute(.indexed) var effectiveDate: Date
    
    // ... resto del modelo
}
```

**Impacto**: Queries 5-10x más rápidas con índices apropiados.

#### 2. Lazy Loading y Pagination

```swift
// DataService.swift - Pagination para transacciones
func fetchTransactionsPaginated(
    offset: Int = 0,
    limit: Int = 50,
    sortBy: KeyPath<Transaction, Date> = \.date
) async throws -> [Transaction] {
    let descriptor = FetchDescriptor<Transaction>(
        sortBy: [SortDescriptor(sortBy, order: .reverse)]
    )
    
    var transactions = try modelContext.fetch(descriptor)
    
    // Aplicar paginación manualmente
    let start = offset
    let end = min(offset + limit, transactions.count)
    
    return Array(transactions[start..<end])
}
```

**Beneficio**: Cargar 50 transacciones en vez de 10,000+ reduce memoria y tiempo de carga inicial.

#### 3. Caching de Cálculos

```swift
// CalculationService.swift
@Observable
class CalculationService {
    private var cachedTotals: [String: Decimal] = [:]
    private var cacheTimestamp: [String: Date] = [:]
    private let cacheExpiration: TimeInterval = 60 // 1 minuto
    
    func totalForMonth(
        _ month: Int,
        year: Int,
        type: CategoryType,
        entries: [BudgetEntry]
    ) -> Decimal {
        let cacheKey = "\(year)-\(month)-\(type.rawValue)"
        
        // Check cache
        if let cached = cachedTotals[cacheKey],
           let timestamp = cacheTimestamp[cacheKey],
           Date().timeIntervalSince(timestamp) < cacheExpiration {
            return cached
        }
        
        // Calculate
        let total = entries
            .filter { $0.year == year && $0.month == month }
            .filter { $0.category?.type == type }
            .reduce(Decimal.zero) { $0 + $1.plannedAmount }
        
        // Update cache
        cachedTotals[cacheKey] = total
        cacheTimestamp[cacheKey] = Date()
        
        return total
    }
    
    func invalidateCache() {
        cachedTotals.removeAll()
        cacheTimestamp.removeAll()
    }
}
```

**Beneficio**: Dashboard carga instantáneamente en vez de recalcular todo.

#### 4. Debouncing para Búsquedas

```swift
// TrackingViewModel - Búsqueda optimizada
import Combine

@Observable
class TransactionViewModel {
    var searchText: String = "" {
        didSet {
            searchSubject.send(searchText)
        }
    }
    
    private let searchSubject = PassthroughSubject<String, Never>()
    private var cancellables = Set<AnyCancellable>()
    
    init(modelContext: ModelContext) {
        // Debounce de 300ms
        searchSubject
            .debounce(for: .milliseconds(300), scheduler: DispatchQueue.main)
            .sink { [weak self] searchText in
                self?.performSearch(searchText)
            }
            .store(in: &cancellables)
    }
    
    private func performSearch(_ text: String) {
        // Ejecutar búsqueda
    }
}
```

**Beneficio**: Evita queries innecesarias mientras el usuario escribe.

#### 5. Background Fetch para CloudKit

```swift
// CloudSyncService - Sync en background
func setupBackgroundSync() {
    // Sync cada 15 minutos en background
    let backgroundTask = BGProcessingTaskRequest(identifier: "com.tudominio.BudgetApp.sync")
    backgroundTask.earliestBeginDate = Date(timeIntervalSinceNow: 15 * 60)
    
    do {
        try BGTaskScheduler.shared.submit(backgroundTask)
    } catch {
        print("Could not schedule app refresh: \(error)")
    }
}

func handleBackgroundSync(task: BGProcessingTask) {
    let syncOperation = Task {
        try await self.syncFromCloud()
        try await self.syncToCloud()
        task.setTaskCompleted(success: true)
    }
    
    task.expirationHandler = {
        syncOperation.cancel()
        task.setTaskCompleted(success: false)
    }
}
```

#### 6. Compression para Exports

```swift
// DataService - Export optimizado
func exportToCSV() async throws -> Data {
    let transactions = try await fetchAllTransactions()
    
    var csv = "Date,Category,Amount,Type,Details\n"
    
    for transaction in transactions {
        let row = [
            transaction.date.formatted(),
            transaction.category?.name ?? "N/A",
            String(describing: transaction.amount),
            transaction.type.rawValue,
            transaction.details.replacingOccurrences(of: ",", with: ";")
        ].joined(separator: ",")
        csv += row + "\n"
    }
    
    // Comprimir con gzip
    guard let data = csv.data(using: .utf8),
          let compressed = try? (data as NSData).compressed(using: .lzfse) as Data else {
        throw ExportError.compressionFailed
    }
    
    return compressed
}
```

**Beneficio**: Archivo 70-80% más pequeño, compartir más rápido.

### Memory Management

#### Estrategias de Gestión de Memoria

**1. Liberar memoria de Views no visibles**:
```swift
// ContentView.swift
TabView(selection: $selectedTab) {
    BudgetPlanningView()
        .tag(Tab.budget)
        .onDisappear {
            // Liberar cache cuando la tab no es visible
            budgetViewModel.clearCache()
        }
    
    TrackingListView()
        .tag(Tab.tracking)
    
    DashboardView()
        .tag(Tab.dashboard)
}
```

**2. Usar LazyVStack en vez de VStack para listas**:
```swift
// TransactionListView - Versión optimizada
ScrollView {
    LazyVStack(spacing: 8) {
        ForEach(transactions) { transaction in
            TransactionRowView(transaction: transaction)
        }
    }
}
// Beneficio: Solo renderiza células visibles, ahorra ~80% de memoria
```

**3. Imágenes y Assets optimizados**:
- Usar Asset Catalog con automatic slicing
- Comprimir imágenes con ImageOptim
- Lazy loading de SF Symbols

### Análisis de Trade-offs

#### SwiftData vs Core Data

| Aspecto | SwiftData | Core Data |
|---------|-----------|-----------|
| Código requerido | ⭐⭐⭐⭐⭐ Mínimo | ⭐⭐ Verbose |
| Performance | ⭐⭐⭐⭐ Excelente | ⭐⭐⭐⭐ Excelente |
| Debugging | ⭐⭐⭐ En mejora | ⭐⭐⭐⭐⭐ Maduro |
| Compatibilidad | iOS 17+ | iOS 3+ |
| Migration tools | ⭐⭐⭐ Básicos | ⭐⭐⭐⭐⭐ Completos |

**Decisión**: SwiftData es óptimo para apps nuevas con target iOS 17+.

#### CloudKit vs Firebase/Supabase

| Aspecto | CloudKit | Firebase |
|---------|----------|----------|
| Costo | ⭐⭐⭐⭐⭐ Free tier generoso | ⭐⭐⭐ Costoso |
| Integración Apple | ⭐⭐⭐⭐⭐ Nativa | ⭐⭐ SDK externo |
| Cross-platform | ⭐⭐ Solo Apple | ⭐⭐⭐⭐⭐ Universal |
| Setup | ⭐⭐⭐⭐ Simple | ⭐⭐⭐ Moderado |
| Realtime | ⭐⭐⭐ Subscriptions | ⭐⭐⭐⭐⭐ Firestore |

**Decisión**: CloudKit es óptimo para ecosistema exclusivo Apple.

#### Swift Charts vs Charts.js/Highcharts

| Aspecto | Swift Charts | Charts.js |
|---------|--------------|-----------|
| Performance | ⭐⭐⭐⭐⭐ GPU Metal | ⭐⭐⭐ Canvas/WebGL |
| Integración | ⭐⭐⭐⭐⭐ SwiftUI nativo | ⭐⭐ WebView |
| Personalización | ⭐⭐⭐⭐ Buena | ⭐⭐⭐⭐⭐ Ilimitada |
| Tipos de charts | ⭐⭐⭐⭐ ~8 tipos | ⭐⭐⭐⭐⭐ 20+ tipos |
| File size | ⭐⭐⭐⭐⭐ 0 KB (built-in) | ⭐⭐ ~200KB |

**Decisión**: Swift Charts es óptimo para charts estándar con mejor performance.

### Benchmarks Esperados

#### Operaciones de Base de Datos

| Operación | Tiempo Esperado | Memoria |
|-----------|-----------------|---------|
| Fetch 50 categorías | <5ms | ~500KB |
| Fetch 1000 transacciones | ~15-25ms | ~5MB |
| Insert transacción | ~2-5ms | ~100KB |
| Update budget entry | ~3-7ms | ~100KB |
| Delete con cascade | ~10-20ms | ~200KB |
| Complex query con joins | ~20-40ms | ~2MB |

#### Renderizado de UI

| Vista | Tiempo de Carga | FPS |
|-------|-----------------|-----|
| Budget Planning Grid (12 meses) | ~50-100ms | 60fps |
| Tracking List (50 items) | ~30-60ms | 60fps |
| Dashboard con 4 charts | ~150-300ms | 60fps |
| Settings | ~20-40ms | 60fps |

#### CloudKit Sync

| Operación | Tiempo (WiFi) | Tiempo (LTE) |
|-----------|---------------|--------------|
| Sync 100 transacciones | ~200-500ms | ~500ms-1.5s |
| Sync 20 categorías | ~100-200ms | ~200-500ms |
| Full sync inicial | ~1-3s | ~3-8s |
| Incremental sync | ~200-800ms | ~500ms-2s |

### Recomendaciones de Optimización

**Para datasets pequeños (< 1000 transacciones)**:
- No pagination necesaria
- Cache simple en memoria
- Sync cada 15 minutos

**Para datasets medianos (1000-10000 transacciones)**:
- Pagination obligatoria (50-100 items)
- Cache con expiration
- Sync cada 30 minutos
- Considerar archive de transacciones antiguas

**Para datasets grandes (> 10000 transacciones)**:
- Pagination agresiva (25-50 items)
- Cache persistente (UserDefaults para totales)
- Sync manual + background cada hora
- Archive automático de transacciones > 2 años
- Considerar agregación mensual en vez de transacciones individuales

### Monitoring y Profiling

**Herramientas a usar**:
- **Instruments**: Time Profiler, Allocations, Leaks
- **MetricKit**: Performance metrics en producción
- **Xcode Organizer**: Crash reports, battery usage

**Métricas clave a monitorear**:
- App launch time: Target < 400ms
- Memory footprint: Target < 100MB
- Battery impact: Target "Low" en Settings
- Crash-free rate: Target > 99.5%

---

## Features Adicionales para Apps Nativas

### iOS/iPadOS Específico

- **Widget**: Resumen de presupuesto en home screen
- **Shortcuts**: Integración con Shortcuts app
- **Siri**: "Add expense $50 for groceries"
- **FaceID/TouchID**: Protección de datos sensibles
- **Dark Mode**: Soporte completo
- **iPad Multitasking**: Stage Manager, Split View
- **Pencil Support**: Notas y anotaciones

### macOS Específico

- **Menu Bar App**: Acceso rápido desde menu bar
- **Keyboard Shortcuts**: Atajos completos (⌘N, ⌘E, etc.)
- **Export**: Excel, CSV, PDF
- **Printing**: Reportes imprimibles
- **Multi-Window**: Múltiples ventanas simultáneas
- **Touch Bar**: Controles rápidos (si aplica)

### Diagrama de Flujo de Usuario

```mermaid
flowchart TD
    Start([Abrir App]) --> MainTabs{Seleccionar Tab}
    
    MainTabs -->|Budget| B1
    MainTabs -->|Tracking| T1
    MainTabs -->|Dashboard| D1
    MainTabs -->|Settings| S1
    
    subgraph BudgetFlowSection["Planificación de Presupuesto"]
        B1[Ver Grid Mensual]
        B2{Acción?}
        B3[Agregar Categoría]
        B4[Editar Monto]
        B5[Ver Totales]
        
        B1 --> B2
        B2 -->|Nueva| B3
        B2 -->|Editar| B4
        B2 -->|Ver| B5
        B3 --> B1
        B4 --> B1
    end
    
    subgraph TrackingFlowSection["Seguimiento de Transacciones"]
        T1[Ver Lista]
        T2{Acción?}
        T3[Agregar Transacción]
        T4[Seleccionar Categoría]
        T5[Ingresar Monto]
        T6[Guardar]
        T7[Ver Balance Actual]
        T8[Buscar/Filtrar]
        
        T1 --> T2
        T2 -->|Nueva| T3
        T2 -->|Buscar| T8
        T3 --> T4
        T4 --> T5
        T5 --> T6
        T6 --> T7
        T7 --> T1
        T8 --> T1
    end
    
    subgraph DashboardFlowSection["Dashboard y Métricas"]
        D1[Ver Dashboard]
        D2[Seleccionar Período]
        D3[Ver Gráficos]
        D4[Ver Breakdown]
        D5{Exportar?}
        D6[Export CSV]
        
        D1 --> D2
        D2 --> D3
        D3 --> D4
        D4 --> D5
        D5 -->|Sí| D6
        D5 -->|No| D1
    end
    
    subgraph SettingsFlowSection["Configuración"]
        S1[Abrir Settings]
        S2{Qué configurar?}
        S3[Cambiar Idioma]
        S4[Cambiar Moneda]
        S5[Gestionar Categorías]
        S6[Configurar Sync]
        
        S1 --> S2
        S2 --> S3
        S2 --> S4
        S2 --> S5
        S2 --> S6
    end
    
    B5 --> Sync[Sync con CloudKit]
    T7 --> Sync
    S6 --> Sync
    
    Sync -.Background.-> OtherDevices[(Otros Dispositivos)]
    
    style Start fill:#5AC8FA,color:#fff
    style Sync fill:#34C759,color:#fff
    style OtherDevices fill:#FF9500,color:#fff
```

---

## Conceptos Fundamentales de Swift y SwiftUI

Esta sección cubre los conceptos clave que se utilizarán durante la implementación.

### Swift 5.9+ Features Utilizados

#### 1. Concurrency con async/await

```swift
// ❌ Callback hell (antiguo)
func fetchData(completion: @escaping (Result<Data, Error>) -> Void) {
    URLSession.shared.dataTask(with: url) { data, response, error in
        if let error = error {
            completion(.failure(error))
        } else if let data = data {
            completion(.success(data))
        }
    }.resume()
}

// ✅ Async/await (moderno)
func fetchData() async throws -> Data {
    let (data, _) = try await URLSession.shared.data(from: url)
    return data
}

// Uso en ViewModels
@MainActor
func loadCategories() async {
    do {
        categories = try await dataService.fetchCategories()
    } catch {
        errorMessage = error.localizedDescription
    }
}
```

**Por qué importa**: 
- Código más legible y secuencial
- No más callback hell
- Error handling natural con try/catch
- `@MainActor` garantiza actualizaciones en main thread

#### 2. Actor Model para Thread Safety

```swift
// ❌ Sin thread safety
class DataService {
    var cache: [String: Any] = [:]
    
    func save(key: String, value: Any) {
        cache[key] = value  // ⚠️ Race condition posible
    }
}

// ✅ Con Actor (thread-safe)
actor DataService {
    var cache: [String: Any] = [:]
    
    func save(key: String, value: Any) {
        cache[key] = value  // ✅ Thread-safe automáticamente
    }
}

// Uso
let service = DataService()
await service.save(key: "user", value: user)  // await obligatorio
```

**Por qué importa**:
- Elimina race conditions automáticamente
- No necesitas locks/semaphores manualmente
- El compilador garantiza seguridad
- Perfecto para services que acceden datos

#### 3. Observation Framework (iOS 17+)

```swift
// ❌ Antiguo (ObservableObject con Combine)
class ViewModel: ObservableObject {
    @Published var count = 0
    @Published var name = ""
    
    func increment() {
        count += 1  // Publica cambio
    }
}

// ✅ Nuevo (@Observable)
@Observable
class ViewModel {
    var count = 0
    var name = ""
    
    func increment() {
        count += 1  // Automáticamente observable
    }
}

// Uso en Views
struct ContentView: View {
    let viewModel = ViewModel()
    
    var body: some View {
        Text("\(viewModel.count)")  // ✅ Auto-updates, sin @ObservedObject
    }
}
```

**Por qué importa**:
- Menos boilerplate (@Published, @ObservedObject)
- Mejor performance (solo re-render lo que cambia)
- Más simple y legible
- Macro-based (Swift 5.9+)

#### 4. Result Builders (@resultBuilder)

```swift
// SwiftUI usa Result Builders para DSL
struct ContentView: View {
    var body: some View {
        VStack {              // Result builder permite esto
            Text("Hello")     // Sin comas
            Text("World")     // Sin return
            Button("Tap") {}  // Sintaxis declarativa
        }
    }
}

// Custom result builder para configuración
@resultBuilder
struct ConfigBuilder {
    static func buildBlock(_ components: Config...) -> [Config] {
        components
    }
}

func configure(@ConfigBuilder builder: () -> [Config]) {
    let configs = builder()
}

// Uso
configure {
    ColorConfig(.blue)
    FontConfig(.title)
    PaddingConfig(16)
}
```

**Por qué importa**:
- Hace posible el DSL de SwiftUI
- Sintaxis declarativa y legible
- No necesitas arrays manuales

#### 5. Property Wrappers Clave

```swift
// @Environment - Acceder al entorno
struct MyView: View {
    @Environment(\.modelContext) private var modelContext
    @Environment(\.colorScheme) var colorScheme
    
    var body: some View {
        Text("Mode: \(colorScheme == .dark ? "Dark" : "Light")")
    }
}

// @State - Estado local de la view
struct CounterView: View {
    @State private var count = 0  // Mutable local state
    
    var body: some View {
        Button("Count: \(count)") {
            count += 1  // ✅ Permitido con @State
        }
    }
}

// @Binding - Referencia a estado padre
struct ChildView: View {
    @Binding var isOn: Bool  // Referencia al estado del padre
    
    var body: some View {
        Toggle("Switch", isOn: $isOn)  // $ = binding
    }
}

struct ParentView: View {
    @State private var isOn = false
    
    var body: some View {
        ChildView(isOn: $isOn)  // Pasa binding
    }
}

// @Query - SwiftData queries (iOS 17+)
struct CategoryListView: View {
    @Query(sort: \.name) var categories: [Category]
    @Query(filter: #Predicate<Category> { $0.type == .income })
    var incomeCategories: [Category]
    
    var body: some View {
        List(categories) { category in
            Text(category.name)
        }
    }
}
```

**Por qué importa**:
- Cada wrapper tiene un propósito específico
- @State para datos locales
- @Binding para comunicación padre-hijo
- @Query para SwiftData (automático)
- @Environment para servicios globales

### SwiftUI Concepts Fundamentales

#### 1. View Protocol y body

```swift
// Toda view implementa View protocol
struct MyView: View {
    // body es una computed property
    var body: some View {
        // Retorna CUALQUIER tipo que conforme a View
        // "some View" = opaque return type
        Text("Hello")
    }
}

// some View permite cambiar tipo sin romper API
struct DynamicView: View {
    let showImage: Bool
    
    var body: some View {
        if showImage {
            Image(systemName: "star")  // Tipo 1
        } else {
            Text("No image")           // Tipo 2
        }
        // ✅ Ambos conforman a View, some View lo permite
    }
}
```

#### 2. View Modifiers

```swift
// Los modifiers retornan NUEVAS views (inmutable)
Text("Hello")
    .font(.title)           // Retorna ModifiedContent<Text, Font>
    .foregroundColor(.blue) // Retorna ModifiedContent<ModifiedContent<...>>
    .padding()              // Y así sucesivamente

// Orden importa
Text("Hello")
    .padding()
    .background(.blue)  // ✅ Padding primero, luego background

Text("Hello")
    .background(.blue)
    .padding()          // ⚠️ Background primero, padding alrededor
```

#### 3. ViewBuilder y @ViewBuilder

```swift
// @ViewBuilder permite múltiples views sin arrays
struct Card<Content: View>: View {
    let content: Content
    
    init(@ViewBuilder content: () -> Content) {
        self.content = content()
    }
    
    var body: some View {
        VStack {
            content
        }
        .padding()
        .background(.ultraThinMaterial)
    }
}

// Uso
Card {
    Text("Title")
    Text("Subtitle")
    Button("Action") {}
}  // ✅ No necesitas arrays o TupleView manual
```

#### 4. State Management Flow

```mermaid
graph TD
    User[User Interaction] --> State[@State changes]
    State --> Body[body re-evaluated]
    Body --> Diff[SwiftUI diffs]
    Diff --> Update[Update only changed views]
    Update --> Render[Render to screen]
    
    style User fill:#5AC8FA,color:#fff
    style State fill:#FF9500,color:#fff
    style Render fill:#34C759,color:#fff
```

```swift
struct ExampleFlow: View {
    @State private var count = 0  // 1. State
    
    var body: some View {          // 2. Body computed
        VStack {
            Text("\(count)")       // 3. Uses state
            Button("Increment") {
                count += 1         // 4. Mutate state
                                   // 5. Body re-computed
                                   // 6. Diff & update
            }
        }
    }
}
```

### SwiftData Deep Dive

#### 1. @Model Macro

```swift
// El @Model macro genera mucho código automáticamente
@Model
class Category {
    var name: String
    var type: CategoryType
    
    init(name: String, type: CategoryType) {
        self.name = name
        self.type = type
    }
}

// Código generado (simplificado):
// - PersistentModel conformance
// - Observable conformance  
// - Backing storage
// - Change tracking
// - Relationship management
```

#### 2. Attributes y Metadata

```swift
@Model
class Transaction {
    // @Attribute configura el campo
    @Attribute(.unique) var id: UUID
    
    // Indexed para queries rápidas
    @Attribute(.indexed) var date: Date
    
    // Transformable para tipos custom
    @Attribute(.transformable(by: DecimalTransformer.self))
    var amount: Decimal
    
    // Externalizable para datos grandes
    @Attribute(.externalStorage) var largeData: Data?
    
    init(date: Date, amount: Decimal) {
        self.id = UUID()
        self.date = date
        self.amount = amount
    }
}
```

#### 3. Relationships

```swift
@Model
class Category {
    var name: String
    
    // One-to-many: Una categoría tiene muchas transacciones
    @Relationship(deleteRule: .cascade, inverse: \Transaction.category)
    var transactions: [Transaction] = []
}

@Model  
class Transaction {
    var amount: Decimal
    
    // Many-to-one: Muchas transacciones pertenecen a una categoría
    var category: Category?
}

// Delete rules:
// - .cascade: Elimina transacciones cuando eliminas categoría
// - .nullify: Pone nil en category de transacciones
// - .deny: No permite eliminar si tiene transacciones
```

#### 4. Predicates (Type-Safe Queries)

```swift
// ❌ Antiguo (NSPredicate - stringly-typed)
let predicate = NSPredicate(format: "year == %d AND month == %d", year, month)

// ✅ Nuevo (#Predicate - type-safe)
let predicate = #Predicate<BudgetEntry> { entry in
    entry.year == year && entry.month == month
}

// Queries complejas type-safe
let predicate = #Predicate<Transaction> { transaction in
    transaction.amount > 100 &&
    transaction.date >= startDate &&
    transaction.date <= endDate &&
    transaction.category?.type == .expense
}

// FetchDescriptor combina predicado, sort, limit
let descriptor = FetchDescriptor<Transaction>(
    predicate: predicate,
    sortBy: [SortDescriptor(\.date, order: .reverse)],
    fetchLimit: 50
)

let transactions = try modelContext.fetch(descriptor)
```

### Patrones de Arquitectura Aplicados

#### 1. MVVM con Observation

```swift
// Model (SwiftData)
@Model
class Transaction {
    var amount: Decimal
    var date: Date
}

// ViewModel (@Observable)
@Observable
class TransactionViewModel {
    var transactions: [Transaction] = []
    var isLoading = false
    
    private let dataService: DataService
    
    init(dataService: DataService) {
        self.dataService = dataService
    }
    
    @MainActor
    func fetchTransactions() async {
        isLoading = true
        transactions = await dataService.fetchAll()
        isLoading = false
    }
}

// View (SwiftUI)
struct TransactionListView: View {
    let viewModel: TransactionViewModel
    
    var body: some View {
        List(viewModel.transactions) { transaction in
            TransactionRow(transaction: transaction)
        }
        .overlay {
            if viewModel.isLoading {
                ProgressView()
            }
        }
        .task {
            await viewModel.fetchTransactions()
        }
    }
}
```

#### 2. Dependency Injection

```swift
// Protocol para testing
protocol DataServiceProtocol {
    func fetch() async throws -> [Category]
}

// Implementación real
actor DataService: DataServiceProtocol {
    func fetch() async throws -> [Category] {
        // Real implementation
    }
}

// Mock para testing
actor MockDataService: DataServiceProtocol {
    var mockData: [Category] = []
    
    func fetch() async throws -> [Category] {
        return mockData
    }
}

// ViewModel con DI
@Observable
class ViewModel {
    private let dataService: DataServiceProtocol
    
    init(dataService: DataServiceProtocol) {
        self.dataService = dataService
    }
}

// Uso en producción
let viewModel = ViewModel(dataService: DataService())

// Uso en tests
let mockService = MockDataService()
mockService.mockData = [Category(...)]
let viewModel = ViewModel(dataService: mockService)
```

### Best Practices Aplicadas

#### 1. MainActor para UI Updates

```swift
@Observable
class ViewModel {
    var data: [Item] = []
    
    // ✅ @MainActor garantiza ejecución en main thread
    @MainActor
    func loadData() async {
        data = await service.fetch()  // UI update seguro
    }
    
    // ❌ Sin @MainActor
    func loadDataWrong() async {
        data = await service.fetch()  // ⚠️ Puede causar crash
    }
}
```

#### 2. Structured Concurrency

```swift
// ✅ TaskGroup para operaciones paralelas
func fetchAllData() async throws {
    try await withThrowingTaskGroup(of: Void.self) { group in
        group.addTask {
            self.categories = try await self.dataService.fetchCategories()
        }
        group.addTask {
            self.transactions = try await self.dataService.fetchTransactions()
        }
        group.addTask {
            self.budgetEntries = try await self.dataService.fetchBudgetEntries()
        }
        
        try await group.waitForAll()
    }
}

// ✅ async let para operaciones independientes
func fetchData() async throws {
    async let categories = dataService.fetchCategories()
    async let transactions = dataService.fetchTransactions()
    async let entries = dataService.fetchBudgetEntries()
    
    // Await all en paralelo
    (self.categories, self.transactions, self.budgetEntries) = 
        try await (categories, transactions, entries)
}
```

#### 3. Error Handling Robusto

```swift
enum AppError: Error, LocalizedError {
    case networkError(Error)
    case dataCorrupted
    case unauthorized
    case custom(String)
    
    var errorDescription: String? {
        switch self {
        case .networkError(let error):
            return "Network error: \(error.localizedDescription)"
        case .dataCorrupted:
            return "Data is corrupted. Please reinstall."
        case .unauthorized:
            return "Please sign in to continue"
        case .custom(let message):
            return message
        }
    }
}

@Observable
class ViewModel {
    var errorMessage: String?
    
    func performAction() async {
        do {
            try await riskyOperation()
        } catch let error as AppError {
            errorMessage = error.errorDescription
        } catch {
            errorMessage = "An unexpected error occurred"
        }
    }
}
```

#### 4. Memory Management

```swift
// ✅ weak self en closures
class Service {
    func fetchData(completion: @escaping (Data) -> Void) {
        URLSession.shared.dataTask(with: url) { [weak self] data, _, error in
            guard let self = self else { return }
            // use self safely
        }
    }
}

// ✅ @MainActor classes automáticamente main-thread
@MainActor
class ViewModel {
    // Todas las propiedades y métodos en main thread
    var data: [Item] = []
    
    func update() {
        // Siempre en main thread, no necesitas DispatchQueue.main
    }
}

// ✅ Cancelar tasks cuando view desaparece
struct MyView: View {
    @State private var task: Task<Void, Never>?
    
    var body: some View {
        Text("Loading...")
            .task {
                task = Task {
                    await loadData()
                }
            }
            .onDisappear {
                task?.cancel()
            }
    }
}
```

### Performance Optimization Patterns

#### 1. LazyVStack vs VStack

```swift
// ❌ VStack renderiza TODO
ScrollView {
    VStack {
        ForEach(1...10000, id: \.self) { i in
            Text("\(i)")  // ⚠️ 10,000 views creadas
        }
    }
}

// ✅ LazyVStack renderiza solo lo visible
ScrollView {
    LazyVStack {
        ForEach(1...10000, id: \.self) { i in
            Text("\(i)")  // ✅ Solo ~20 views creadas
        }
    }
}
```

#### 2. Equatable para Skip Updates

```swift
struct ExpensiveView: View, Equatable {
    let data: ComplexData
    
    var body: some View {
        // Expensive rendering
        ComplexChart(data: data)
    }
    
    // Define cuándo debe re-renderizar
    static func == (lhs: Self, rhs: Self) -> Bool {
        lhs.data.id == rhs.data.id
    }
}

// Uso con .equatable()
struct ParentView: View {
    @State private var data: ComplexData
    
    var body: some View {
        ExpensiveView(data: data)
            .equatable()  // Solo re-render si cambió según ==
    }
}
```

#### 3. Task Priorities

```swift
// Critical: User-initiated
Task(priority: .userInitiated) {
    await updateUI()
}

// Medium: Background work
Task(priority: .medium) {
    await syncData()
}

// Low: Maintenance
Task(priority: .low) {
    await cleanupCache()
}
```

### Swift Charts Essentials

```swift
import Charts

struct MonthlyChart: View {
    let data: [(month: String, amount: Decimal)]
    
    var body: some View {
        Chart {
            ForEach(data, id: \.month) { item in
                // BarMark para barras
                BarMark(
                    x: .value("Month", item.month),
                    y: .value("Amount", item.amount)
                )
                .foregroundStyle(.blue)
                
                // Anotaciones
                .annotation(position: .top) {
                    Text("\(item.amount)")
                        .font(.caption)
                }
            }
        }
        // Personalización
        .chartXAxis {
            AxisMarks(position: .bottom)
        }
        .chartYAxis {
            AxisMarks(position: .leading)
        }
        .chartLegend(position: .bottom)
        .frame(height: 300)
    }
}

// Tipos de marks:
// - BarMark: Gráfico de barras
// - LineMark: Gráfico de líneas
// - AreaMark: Área bajo línea
// - PointMark: Puntos
// - RectangleMark: Heatmaps
// - RuleMark: Líneas de referencia
// - SectorMark: Gráficos de pie/donut
```

### Testing Essentials

```swift
import XCTest
@testable import BudgetCore

// Test async code
class ViewModelTests: XCTestCase {
    func testFetchData() async throws {
        let mockService = MockDataService()
        let viewModel = ViewModel(dataService: mockService)
        
        await viewModel.fetchData()
        
        XCTAssertFalse(viewModel.isLoading)
        XCTAssertEqual(viewModel.data.count, 10)
    }
}

// Test SwiftData
class ModelTests: XCTestCase {
    var modelContainer: ModelContainer!
    var modelContext: ModelContext!
    
    override func setUp() {
        // In-memory container para tests
        let config = ModelConfiguration(isStoredInMemoryOnly: true)
        modelContainer = try! ModelContainer(
            for: Category.self,
            configurations: config
        )
        modelContext = ModelContext(modelContainer)
    }
    
    func testCategoryCreation() throws {
        let category = Category(name: "Test", type: .income)
        modelContext.insert(category)
        try modelContext.save()
        
        let descriptor = FetchDescriptor<Category>()
        let categories = try modelContext.fetch(descriptor)
        
        XCTAssertEqual(categories.count, 1)
        XCTAssertEqual(categories.first?.name, "Test")
    }
}
```

### Memory Management Avanzado

#### 1. ARC (Automatic Reference Counting) Internals

```swift
// ARC cuenta referencias a objetos en memoria
class BudgetViewModel {
    var dataService: DataService  // Strong reference (default)
    weak var delegate: ViewDelegate?  // Weak: no incrementa count
    unowned var coordinator: Coordinator  // Unowned: asume siempre válido
    
    init(dataService: DataService, coordinator: Coordinator) {
        self.dataService = dataService
        self.coordinator = coordinator  // unowned = no nil check needed
    }
}
```

**Cuándo usar cada uno:**
- **Strong (default)**: Cuando esta clase posee el objeto
- **Weak**: Para delegates, observables, evitar retain cycles (puede ser nil)
- **Unowned**: Como weak pero asume que siempre existe (crashea si nil)

#### 2. Retain Cycles en Closures

```swift
// ❌ Retain cycle - ViewModel y closure se retienen mutuamente
class ViewModel {
    var onUpdate: (() -> Void)?
    var data: [Item] = []
    
    func setupObserver() {
        onUpdate = {
            // 'self' es strong reference → retain cycle
            self.data.append(Item())
        }
    }
}

// ✅ Solución 1: [weak self]
class ViewModel {
    var onUpdate: (() -> Void)?
    var data: [Item] = []
    
    func setupObserver() {
        onUpdate = { [weak self] in
            guard let self = self else { return }
            self.data.append(Item())
        }
    }
}

// ✅ Solución 2: [unowned self] (si sabes que siempre existe)
class ViewModel {
    var onUpdate: (() -> Void)?
    var data: [Item] = []
    
    func setupObserver() {
        onUpdate = { [unowned self] in
            self.data.append(Item())  // No need for guard
        }
    }
}
```

#### 3. Retain Cycles en Observation Framework

```swift
// ✅ @Observable no tiene retain cycles automáticamente
@Observable
class ParentViewModel {
    var childViewModel: ChildViewModel?
    
    func setup() {
        childViewModel = ChildViewModel()
        // No necesitas [weak self] para propiedades @Observable
    }
}

// ⚠️ PERO con closures tradicionales sí necesitas weak
@Observable
class ViewModel {
    var data: [Item] = []
    
    func startTimer() {
        Timer.scheduledTimer(withTimeInterval: 1.0, repeats: true) { [weak self] _ in
            guard let self = self else { return }
            self.data.append(Item())
        }
    }
}
```

#### 4. Task Lifecycle y Cancelación

```swift
@Observable
class ViewModel {
    var currentTask: Task<Void, Never>?
    
    func loadData() {
        // Cancelar task anterior
        currentTask?.cancel()
        
        currentTask = Task { [weak self] in
            guard let self = self else { return }
            
            // Check for cancellation
            try? await Task.sleep(nanoseconds: 1_000_000_000)
            if Task.isCancelled { return }
            
            let data = await self.fetchData()
            
            // Check again antes de actualizar UI
            if Task.isCancelled { return }
            
            await MainActor.run {
                self.data = data
            }
        }
    }
    
    func cleanup() {
        currentTask?.cancel()
        currentTask = nil
    }
}
```

**Referencias:**
- WWDC 2021: "Discover concurrency in SwiftUI"
- WWDC 2023: "What's new in Swift"

---

### Layout System Deep Dive

#### 1. Layout Protocol (iOS 16+)

```swift
// Custom layout que distribuye views en espiral
struct SpiralLayout: Layout {
    // 1. Proponer tamaño para cada subview
    func sizeThatFits(
        proposal: ProposedViewSize,
        subviews: Subviews,
        cache: inout ()
    ) -> CGSize {
        let maxSize = subviews.map { $0.sizeThatFits(proposal) }
            .reduce(CGSize.zero) { 
                CGSize(
                    width: max($0.width, $1.width),
                    height: max($0.height, $1.height)
                )
            }
        return CGSize(width: maxSize.width * 2, height: maxSize.height * 2)
    }
    
    // 2. Colocar cada subview
    func placeSubviews(
        in bounds: CGRect,
        proposal: ProposedViewSize,
        subviews: Subviews,
        cache: inout ()
    ) {
        let radius: CGFloat = min(bounds.width, bounds.height) / 3
        let center = CGPoint(x: bounds.midX, y: bounds.midY)
        
        for (index, subview) in subviews.enumerated() {
            let angle = Angle.degrees(Double(index) * 360.0 / Double(subviews.count))
            let x = center.x + cos(angle.radians) * radius
            let y = center.y + sin(angle.radians) * radius
            
            subview.place(
                at: CGPoint(x: x, y: y),
                anchor: .center,
                proposal: proposal
            )
        }
    }
}

// Uso
SpiralLayout {
    ForEach(categories) { category in
        CategoryCard(category: category)
    }
}
```

#### 2. GeometryReader: Performance y Alternativas

```swift
// ❌ GeometryReader hace que parent view sea flexible
// Puede causar layout inesperados
VStack {
    GeometryReader { geometry in
        Text("Width: \(geometry.size.width)")
    }
    // ⚠️ GeometryReader toma TODO el espacio disponible
}

// ✅ Alternativa 1: backgroundPreferenceValue (iOS 17+)
struct AdaptiveView: View {
    @State private var size: CGSize = .zero
    
    var body: some View {
        Text("Content")
            .background {
                GeometryReader { geometry in
                    Color.clear.preference(
                        key: SizePreferenceKey.self,
                        value: geometry.size
                    )
                }
            }
            .onPreferenceChange(SizePreferenceKey.self) { newSize in
                size = newSize
            }
    }
}

struct SizePreferenceKey: PreferenceKey {
    static var defaultValue: CGSize = .zero
    static func reduce(value: inout CGSize, nextValue: () -> CGSize) {
        value = nextValue()
    }
}

// ✅ Alternativa 2: frame con reader (iOS 16+)
Text("Content")
    .frame(maxWidth: .infinity)
    .background {
        GeometryReader { geo in
            Color.clear.task {
                // Use geo.size
            }
        }
    }
```

#### 3. Coordinate Spaces

```swift
struct CoordinateSpaceExample: View {
    var body: some View {
        VStack {
            ScrollView {
                VStack(spacing: 20) {
                    ForEach(0..<50) { index in
                        GeometryReader { geo in
                            let minY = geo.frame(in: .named("scroll")).minY
                            let height = geo.size.height
                            
                            // Parallax effect
                            Text("Row \(index)")
                                .frame(maxWidth: .infinity)
                                .background(
                                    Color.blue.opacity(
                                        Double(minY) / Double(height)
                                    )
                                )
                                .offset(y: minY * 0.5)
                        }
                        .frame(height: 60)
                    }
                }
            }
            .coordinateSpace(name: "scroll")
        }
    }
}

// Coordinate spaces disponibles:
// .local - relativo a la view actual
// .global - relativo a la ventana completa
// .named("customName") - custom coordinate space
```

#### 4. Alignment Guides Custom

```swift
// Custom alignment para alinear baselines personalizados
extension VerticalAlignment {
    private struct CustomAlignment: AlignmentID {
        static func defaultValue(in context: ViewDimensions) -> CGFloat {
            context[VerticalAlignment.center]
        }
    }
    
    static let customCenter = VerticalAlignment(CustomAlignment.self)
}

struct CustomAlignmentExample: View {
    var body: some View {
        HStack(alignment: .customCenter) {
            Text("Short")
                .alignmentGuide(.customCenter) { d in
                    d[VerticalAlignment.center]
                }
            
            VStack {
                Text("Tall")
                Text("Content")
            }
            .alignmentGuide(.customCenter) { d in
                d[VerticalAlignment.center]
            }
        }
    }
}
```

**Referencias:**
- WWDC 2022: "Compose custom layouts with SwiftUI"
- WWDC 2020: "Building custom views in SwiftUI"

---

### Animation Architecture

#### 1. Transaction System

```swift
// Transacciones controlan animaciones en la jerarquía
struct TransactionExample: View {
    @State private var scale: CGFloat = 1.0
    
    var body: some View {
        VStack {
            Circle()
                .scaleEffect(scale)
                .animation(.spring(), value: scale)
            
            Button("Animate without sound") {
                // withTransaction permite override de propiedades
                var transaction = Transaction(animation: .spring())
                transaction.disablesAnimations = false
                transaction.isContinuous = false
                
                withTransaction(transaction) {
                    scale = scale == 1.0 ? 1.5 : 1.0
                }
            }
            
            Button("Animate without animation") {
                var transaction = Transaction()
                transaction.disablesAnimations = true
                
                withTransaction(transaction) {
                    scale = scale == 1.0 ? 1.5 : 1.0
                }
            }
        }
    }
}
```

#### 2. Implicit vs Explicit Animations

```swift
struct AnimationComparison: View {
    @State private var isExpanded = false
    
    var body: some View {
        VStack {
            // ✅ IMPLICIT: .animation() modifier
            Rectangle()
                .frame(width: isExpanded ? 200 : 100)
                .animation(.spring(response: 0.6), value: isExpanded)
            
            // ✅ EXPLICIT: withAnimation { }
            Rectangle()
                .frame(width: isExpanded ? 200 : 100)
            
            Button("Toggle") {
                withAnimation(.spring(response: 0.6)) {
                    isExpanded.toggle()
                }
            }
        }
    }
}

// Regla general:
// - Implicit (.animation): cuando SOLO esta view debe animarse
// - Explicit (withAnimation): cuando múltiples views deben animarse juntas
```

#### 3. matchedGeometryEffect Deep Dive

```swift
struct MatchedGeometryExample: View {
    @State private var isExpanded = false
    @Namespace private var animation
    
    var body: some View {
        VStack {
            if isExpanded {
                expandedView
            } else {
                collapsedView
            }
        }
        .onTapGesture {
            withAnimation(.spring(response: 0.6, dampingFraction: 0.8)) {
                isExpanded.toggle()
            }
        }
    }
    
    var collapsedView: some View {
        HStack {
            Circle()
                .fill(.blue)
                .frame(width: 50, height: 50)
                .matchedGeometryEffect(
                    id: "avatar",
                    in: animation,
                    properties: .frame  // Solo animar frame, no size
                )
            
            Text("Title")
                .matchedGeometryEffect(id: "title", in: animation)
        }
    }
    
    var expandedView: some View {
        VStack {
            Circle()
                .fill(.blue)
                .frame(width: 150, height: 150)
                .matchedGeometryEffect(id: "avatar", in: animation)
            
            Text("Title")
                .font(.largeTitle)
                .matchedGeometryEffect(id: "title", in: animation)
            
            Text("Additional content here...")
        }
    }
}

// Properties disponibles:
// .frame - solo posición y frame
// .size - solo tamaño
// .position - solo posición
```

#### 4. Spring Physics Profundo

```swift
struct SpringPhysicsExample: View {
    @State private var offset: CGFloat = 0
    
    var body: some View {
        VStack(spacing: 30) {
            // Response: duración del movimiento (segundos)
            // DampingFraction: 0 = rebote infinito, 1 = sin rebote
            
            Circle()
                .offset(x: offset)
                .onTapGesture {
                    withAnimation(.spring(response: 0.3, dampingFraction: 0.3)) {
                        offset = offset == 0 ? 100 : 0
                    }
                }
            
            Text("Response: 0.3, Damping: 0.3 (bouncy)")
            
            Circle()
                .offset(x: offset)
                .onTapGesture {
                    withAnimation(.spring(response: 0.6, dampingFraction: 0.8)) {
                        offset = offset == 0 ? 100 : 0
                    }
                }
            
            Text("Response: 0.6, Damping: 0.8 (smooth)")
            
            Circle()
                .offset(x: offset)
                .onTapGesture {
                    withAnimation(.spring(response: 1.0, dampingFraction: 1.0)) {
                        offset = offset == 0 ? 100 : 0
                    }
                }
            
            Text("Response: 1.0, Damping: 1.0 (linear)")
        }
    }
}

// Reglas para springs naturales:
// - Botones/taps: response: 0.3-0.4, damping: 0.6-0.8
// - Scroll/drag: response: 0.5-0.6, damping: 0.7-0.9
// - Transiciones: response: 0.4-0.5, damping: 0.8-1.0
```

#### 5. TimelineView para Animaciones Complejas

```swift
struct AnimatedChartView: View {
    let data: [CGFloat]
    
    var body: some View {
        TimelineView(.animation) { timeline in
            Canvas { context, size in
                let date = timeline.date.timeIntervalSinceReferenceDate
                let progress = (sin(date) + 1) / 2  // 0...1
                
                for (index, value) in data.enumerated() {
                    let x = CGFloat(index) * (size.width / CGFloat(data.count))
                    let y = size.height - (value * size.height * progress)
                    
                    context.fill(
                        Path(ellipseIn: CGRect(x: x, y: y, width: 10, height: 10)),
                        with: .color(.blue)
                    )
                }
            }
        }
        .frame(height: 200)
    }
}

// TimelineView schedules:
// .animation - Actualiza cada frame (~60fps)
// .periodic(from:by:) - Actualiza en intervalos
// .everyMinute - Actualiza cada minuto
// .explicit([Date]) - Actualiza en dates específicas
```

**Referencias:**
- WWDC 2022: "Explore SwiftUI animation"
- WWDC 2021: "Demystify SwiftUI"

---

### Navigation Patterns Avanzados

#### 1. NavigationStack vs NavigationSplitView

```swift
// NavigationStack: Para iPhone (linear navigation)
struct iPhoneAppView: View {
    @State private var path = NavigationPath()
    
    var body: some View {
        NavigationStack(path: $path) {
            CategoryListView()
                .navigationDestination(for: Category.self) { category in
                    CategoryDetailView(category: category)
                }
                .navigationDestination(for: Transaction.self) { transaction in
                    TransactionDetailView(transaction: transaction)
                }
        }
    }
}

// NavigationSplitView: Para iPad/Mac (multi-column)
struct iPadAppView: View {
    @State private var selectedCategory: Category?
    @State private var selectedTransaction: Transaction?
    
    var body: some View {
        NavigationSplitView {
            // Sidebar
            CategoryListView(selection: $selectedCategory)
        } content: {
            // Content (optional middle column)
            if let category = selectedCategory {
                TransactionListView(
                    category: category,
                    selection: $selectedTransaction
                )
            }
        } detail: {
            // Detail
            if let transaction = selectedTransaction {
                TransactionDetailView(transaction: transaction)
            } else {
                ContentUnavailableView(
                    "Select a transaction",
                    systemImage: "doc.text"
                )
            }
        }
        .navigationSplitViewStyle(.balanced)  // o .prominentDetail
    }
}
```

#### 2. Programmatic Navigation Type-Safe

```swift
// Router pattern con NavigationPath
@Observable
class NavigationRouter {
    var path = NavigationPath()
    
    func navigateTo(_ destination: AppDestination) {
        path.append(destination)
    }
    
    func navigateBack() {
        if !path.isEmpty {
            path.removeLast()
        }
    }
    
    func navigateToRoot() {
        path = NavigationPath()
    }
    
    func navigateToCategory(_ category: Category) {
        path.append(category)
    }
}

enum AppDestination: Hashable {
    case categoryDetail(Category)
    case transactionDetail(Transaction)
    case settings
    case reports
}

struct ContentView: View {
    @State private var router = NavigationRouter()
    
    var body: some View {
        NavigationStack(path: $router.path) {
            HomeView()
                .navigationDestination(for: Category.self) { category in
                    CategoryDetailView(category: category)
                }
                .navigationDestination(for: Transaction.self) { transaction in
                    TransactionDetailView(transaction: transaction)
                }
        }
        .environment(router)
    }
}

// Usar desde cualquier view
struct SomeView: View {
    @Environment(NavigationRouter.self) private var router
    
    var body: some View {
        Button("Go to category") {
            router.navigateTo(.categoryDetail(category))
        }
    }
}
```

#### 3. Deep Linking Implementation

```swift
// 1. Definir URL scheme en Info.plist
// CFBundleURLTypes -> budgetapp://

// 2. Manejar URLs en App
@main
struct BudgetApp: App {
    @State private var router = NavigationRouter()
    
    var body: some Scene {
        WindowGroup {
            ContentView()
                .environment(router)
                .onOpenURL { url in
                    handleDeepLink(url)
                }
        }
    }
    
    func handleDeepLink(_ url: URL) {
        // budgetapp://category/123
        // budgetapp://transaction/456
        guard let components = URLComponents(url: url, resolvingAgainstBaseURL: true) else {
            return
        }
        
        let path = components.path.split(separator: "/")
        guard path.count >= 2 else { return }
        
        switch path[0] {
        case "category":
            if let id = UUID(uuidString: String(path[1])) {
                // Fetch category y navegar
                Task {
                    if let category = await fetchCategory(id: id) {
                        router.navigateTo(.categoryDetail(category))
                    }
                }
            }
        case "transaction":
            if let id = UUID(uuidString: String(path[1])) {
                // Similar para transaction
            }
        default:
            break
        }
    }
}
```

#### 4. State Restoration

```swift
// SceneStorage persiste estado entre launches
struct CategoryListView: View {
    @SceneStorage("selectedCategoryID") 
    private var selectedCategoryID: String?
    
    @Query private var categories: [Category]
    
    var body: some View {
        List(categories) { category in
            NavigationLink(value: category) {
                CategoryRow(category: category)
            }
        }
        .onAppear {
            // Restaurar selección
            if let id = selectedCategoryID,
               let uuid = UUID(uuidString: id),
               let category = categories.first(where: { $0.id == uuid }) {
                // Trigger navigation
            }
        }
        .onChange(of: selectedCategoryID) { oldValue, newValue in
            // Guardar selección
        }
    }
}

// AppStorage persiste entre kills
struct SettingsView: View {
    @AppStorage("hasSeenOnboarding") 
    private var hasSeenOnboarding = false
    
    @AppStorage("preferredCurrency") 
    private var currency = "USD"
    
    var body: some View {
        Form {
            Toggle("Has seen onboarding", isOn: $hasSeenOnboarding)
            Picker("Currency", selection: $currency) {
                Text("USD").tag("USD")
                Text("EUR").tag("EUR")
            }
        }
    }
}
```

**Referencias:**
- WWDC 2022: "The SwiftUI cookbook for navigation"
- WWDC 2023: "What's new in SwiftUI"

---

### SwiftUI Rendering Pipeline

#### 1. View Identity

```swift
// STRUCTURAL IDENTITY (por posición)
struct StructuralIdentityExample: View {
    @State private var showFirst = true
    
    var body: some View {
        VStack {
            if showFirst {
                Text("First")  // View 1
            } else {
                Text("Second")  // View 2 - MISMA posición
            }
            // SwiftUI considera estas DOS views diferentes
        }
    }
}

// EXPLICIT IDENTITY (con .id())
struct ExplicitIdentityExample: View {
    @State private var currentID = 0
    @State private var text = "Hello"
    
    var body: some View {
        TextField("Enter text", text: $text)
            .id(currentID)  // Cambiar ID = nueva view
        
        Button("Reset") {
            currentID += 1  // Nueva identidad = TextField se resetea
        }
    }
}

// VIEW IDENTITY en ForEach
struct ForEachIdentityExample: View {
    @State private var items = ["A", "B", "C"]
    
    var body: some View {
        // ❌ MAL: identidad por posición (index)
        ForEach(0..<items.count, id: \.self) { index in
            Text(items[index])
        }
        // Si items cambia, las views no se actualizan correctamente
        
        // ✅ BIEN: identidad por contenido
        ForEach(items, id: \.self) { item in
            Text(item)
        }
        // Si items[0] cambia de "A" a "Z", SwiftUI sabe que es diferente
    }
}
```

#### 2. Body Evaluation Triggers

```swift
@Observable
class ViewModel {
    var count = 0  // Cambio → body re-evaluates
    var name = ""  // Cambio → body re-evaluates
    
    // Pero solo RE-RENDERIZA lo que usa esa propiedad
}

struct SmartView: View {
    let viewModel: ViewModel
    
    var body: some View {
        print("Body evaluated")  // Se llama cuando CUALQUIER propiedad cambia
        
        return VStack {
            // Pero SOLO este Text se re-renderiza cuando count cambia
            Text("\(viewModel.count)")
            
            // Y SOLO este Text se re-renderiza cuando name cambia
            Text(viewModel.name)
        }
    }
}

// OPTIMIZATION: Dividir en sub-views
struct OptimizedView: View {
    let viewModel: ViewModel
    
    var body: some View {
        VStack {
            CountView(count: viewModel.count)  // Re-evalua solo si count cambia
            NameView(name: viewModel.name)     // Re-evalua solo si name cambia
        }
    }
}

struct CountView: View {
    let count: Int
    
    var body: some View {
        Text("\(count)")
    }
}
```

#### 3. Diffing Algorithm

```swift
// SwiftUI compara el VIEW TREE, no los pixels
struct DiffingExample: View {
    @State private var items = [1, 2, 3]
    
    var body: some View {
        VStack {  // VStack con N items
            ForEach(items, id: \.self) { item in
                Text("\(item)")
            }
        }
        // Cuando items cambia a [1, 2, 3, 4]:
        // SwiftUI NO re-crea todo el VStack
        // Solo agrega UN nuevo Text al final
        // Extremadamente eficiente
    }
}

// OPTIMIZATION: ViewBuilder caching
struct CachedView: View {
    let isOn: Bool
    
    @ViewBuilder
    var expensiveContent: some View {
        // Este content se cachea mientras isOn no cambie
        if isOn {
            ComplexChart()  // Caro de crear
        }
    }
    
    var body: some View {
        VStack {
            Toggle("Show chart", isOn: .constant(isOn))
            expensiveContent  // Reutilizado si isOn no cambió
        }
    }
}
```

#### 4. some View vs any View Performance

```swift
// some View (Opaque type) - FAST
func makeView() -> some View {
    // Compilador conoce el tipo exacto en compile-time
    Text("Hello")
    // Tipo: Text (exacto)
    // No hay dynamic dispatch
}

// any View (Existential type) - SLOWER
func makeViewSlow() -> any View {
    // Tipo se determina en runtime
    if Bool.random() {
        return Text("Hello")  // Boxed
    } else {
        return Image(systemName: "star")  // Boxed
    }
    // Runtime overhead por boxing
}

// BEST PRACTICE: Usa some View siempre que puedas
struct GoodView: View {
    let showImage: Bool
    
    var body: some View {  // some View
        // Usa @ViewBuilder para múltiples tipos
        if showImage {
            Image(systemName: "star")
        } else {
            Text("No image")
        }
        // ✅ some View funciona porque @ViewBuilder
    }
}

// CUANDO USAR any View:
struct Container: View {
    let views: [any View]  // Array heterogéneo
    
    var body: some View {
        VStack {
            ForEach(0..<views.count, id: \.self) { index in
                AnyView(views[index])  // Wrap en AnyView
            }
        }
    }
}
```

**Referencias:**
- WWDC 2021: "Demystify SwiftUI"
- WWDC 2023: "What's new in Swift"

---

### Instruments & Profiling

#### 1. Time Profiler

```swift
// Detectar funciones lentas
// 1. Product → Profile (Cmd+I)
// 2. Seleccionar "Time Profiler"
// 3. Grabar mientras usas la app
// 4. Buscar "heaviest stack trace"

// OPTIMIZATION: Marcar secciones custom
func processData() {
    os_signpost(.begin, log: .default, name: "Data Processing")
    defer {
        os_signpost(.end, log: .default, name: "Data Processing")
    }
    
    // Código a medir
    heavyCalculation()
}

// Ver en Instruments:
// - Signpost intervals muestra "Data Processing"
// - Puedes ver exactamente cuánto tarda
```

#### 2. SwiftUI Layout Debugging

```swift
// Environment key para debug
extension EnvironmentValues {
    var debugLayout: Bool {
        get { self[DebugLayoutKey.self] }
        set { self[DebugLayoutKey.self] = newValue }
    }
}

struct DebugLayoutKey: EnvironmentKey {
    static var defaultValue = false
}

// Usar en views
struct DebugView: View {
    @Environment(\.debugLayout) private var debugLayout
    
    var body: some View {
        VStack {
            Text("Content")
        }
        .border(debugLayout ? .red : .clear)  // Bordes para debug
        .onAppear {
            if debugLayout {
                print("DebugView appeared with size: \(/* size */)")
            }
        }
    }
}

// Activar en app
ContentView()
    .environment(\.debugLayout, true)
```

#### 3. Allocations Instrument

```swift
// Detectar memory leaks
// 1. Product → Profile
// 2. Seleccionar "Leaks" o "Allocations"
// 3. Buscar objetos que crecen constantemente

// COMMON ISSUE: Retain cycles
@Observable
class LeakyViewModel {
    var closure: (() -> Void)?
    var data: [Item] = []
    
    func setup() {
        // ❌ LEAK
        closure = {
            self.data.append(Item())
        }
        
        // ✅ FIX
        closure = { [weak self] in
            self?.data.append(Item())
        }
    }
}

// Mark generation en Instruments:
// Button("Load data") {
//     loadData()
//     // En Instruments, mark generation aquí
// }
// Luego verifica si objetos persisten después de mark
```

#### 4. View Hierarchy Debugging

```swift
// Xcode → Debug → View Debugging → Capture View Hierarchy
// Muestra 3D de todas las views

// OPTIMIZATION: Reducir view depth
// ❌ Deep hierarchy
VStack {
    HStack {
        VStack {
            HStack {
                Text("Deep")
            }
        }
    }
}

// ✅ Flat hierarchy
HStack {
    Text("Flat")
}

// Cada nivel agrega overhead
// Intenta mantener depth < 10 niveles
```

**Referencias:**
- WWDC 2023: "Profile and optimize your SwiftUI app"
- WWDC 2021: "Detect and diagnose memory issues"

---

### Accessibility Patterns

#### 1. VoiceOver Básico

```swift
struct AccessibleView: View {
    var body: some View {
        Button(action: deleteItem) {
            Image(systemName: "trash")
        }
        .accessibilityLabel("Delete item")  // Lo que lee VoiceOver
        .accessibilityHint("Deletes this item permanently")  // Hint adicional
        .accessibilityAddTraits(.isDestructive)  // Indica que es destructivo
    }
}
```

#### 2. Grouping Elements

```swift
struct GroupedAccessibility: View {
    let transaction: Transaction
    
    var body: some View {
        HStack {
            VStack(alignment: .leading) {
                Text(transaction.title)
                Text(transaction.date.formatted())
            }
            
            Spacer()
            
            Text(transaction.amount.formatted())
        }
        // Sin grouping: VoiceOver lee 3 elementos separados
        // Con grouping: lee todo junto
        .accessibilityElement(children: .combine)
        .accessibilityLabel("\(transaction.title), \(transaction.date.formatted()), \(transaction.amount.formatted())")
    }
}
```

#### 3. Dynamic Type Support

```swift
struct DynamicTypeView: View {
    @Environment(\.dynamicTypeSize) private var dynamicTypeSize
    
    var body: some View {
        VStack {
            // ✅ Fonts automáticamente escalan
            Text("Title")
                .font(.title)
            
            Text("Body")
                .font(.body)
            
            // ⚠️ Custom sizes necesitan manual scaling
            Text("Custom")
                .font(.system(size: scaledSize))
        }
        // Limitar scaling si necesario
        .dynamicTypeSize(...DynamicTypeSize.xxxLarge)
    }
    
    var scaledSize: CGFloat {
        switch dynamicTypeSize {
        case .xSmall: return 10
        case .small: return 12
        case .medium: return 14
        case .large: return 16
        case .xLarge: return 18
        case .xxLarge: return 20
        case .xxxLarge: return 22
        default: return 16
        }
    }
}
```

#### 4. Reduce Motion

```swift
struct MotionAwareView: View {
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @State private var isExpanded = false
    
    var body: some View {
        Rectangle()
            .frame(width: isExpanded ? 200 : 100)
            .animation(
                reduceMotion ? .none : .spring(),
                value: isExpanded
            )
        
        Button("Toggle") {
            if reduceMotion {
                // Cambio instantáneo
                isExpanded.toggle()
            } else {
                // Con animación
                withAnimation(.spring()) {
                    isExpanded.toggle()
                }
            }
        }
    }
}
```

**Referencias:**
- WWDC 2023: "Build accessible apps with SwiftUI and UIKit"
- Human Interface Guidelines: Accessibility

---

## Implementación por Fases

### Fase 1: Fundamentos (Semanas 1-2)
- Setup del proyecto Xcode (multi-target)
- Configuración de localización (Inglés/Español)
- Modelos SwiftData
- DataService básico
- UI básica (Budget Planning)

### Fase 2: Features Core (Semanas 3-4)
- ViewModels completos
- CRUD operations
- Tracking de transacciones
- Calculations y validaciones

### Fase 3: Visualizaciones (Semanas 5-6)
- Swift Charts integration
- Dashboard completo
- Métricas y reportes

### Fase 4: Cloud Sync (Semanas 7-8)
- CloudKit setup
- Sync service
- Conflict resolution
- Offline support

### Fase 5: Optimizaciones (Semanas 9-10)
- iPad-specific layouts
- macOS-specific features
- Widgets y extensions
- Polish y refinamiento

### Fase 6: Testing y Release (Semanas 11-12)
- Testing comprehensivo (incluyendo tests de localización)
- App Store assets (Inglés y Español)
- Screenshots localizados
- Beta testing (TestFlight)
- Release

---

## Guía de Implementación Paso a Paso Detallada

Esta sección proporciona el orden exacto de implementación con dependencias claras.

### Timeline de Implementación

```mermaid
gantt
    title Cronograma de Desarrollo - Budget App
    dateFormat  YYYY-MM-DD
    section Fase 1: Fundamentos
    Setup Xcode + Targets           :a1, 2024-01-01, 2d
    Configurar Localización         :a2, after a1, 1d
    Modelos SwiftData               :a3, after a2, 2d
    DataService Básico              :a4, after a3, 3d
    UI Básica                       :a5, after a4, 2d
    
    section Fase 2: Features Core
    ViewModels Completos            :b1, after a5, 3d
    CRUD Operations                 :b2, after b1, 2d
    Tracking Transacciones          :b3, after b2, 3d
    Calculations                    :b4, after b3, 2d
    
    section Fase 3: Visualizaciones
    Swift Charts Setup              :c1, after b4, 2d
    Dashboard Completo              :c2, after c1, 3d
    Métricas y Reportes             :c3, after c2, 2d
    
    section Fase 4: Cloud Sync
    CloudKit Setup                  :d1, after c3, 2d
    Sync Service                    :d2, after d1, 3d
    Conflict Resolution             :d3, after d2, 2d
    Offline Support                 :d4, after d3, 2d
    
    section Fase 5: Optimizaciones
    iPad Layouts                    :e1, after d4, 2d
    macOS Features                  :e2, after e1, 3d
    Widgets                         :e3, after e2, 2d
    Polish                          :e4, after e3, 3d
    
    section Fase 6: Release
    Testing Comprehensivo           :f1, after e4, 3d
    App Store Assets                :f2, after f1, 2d
    Beta Testing                    :f3, after f2, 4d
    Release                         :f4, after f3, 1d
```

### Diagrama de Dependencias entre Componentes

```mermaid
graph TD
    subgraph "Día 1-2"
        A[Xcode Setup]
        B[Localización]
    end
    
    subgraph "Día 3-4"
        C[Types.swift]
        D[Category Model]
        E[BudgetEntry Model]
        F[Transaction Model]
        G[Settings Model]
        H[ModelContainer]
    end
    
    subgraph "Día 5-7"
        I[DataService]
        J[CalculationService]
    end
    
    subgraph "Día 8-10"
        K[Constants]
        L[Extensions]
        M[Formatters]
    end
    
    subgraph "Día 11-15"
        N[BudgetViewModel]
        O[TransactionViewModel]
        P[DashboardViewModel]
    end
    
    subgraph "Día 16-20"
        Q[ContentView]
        R[BudgetPlanningView]
        S[TrackingListView]
        T[DashboardView]
    end
    
    A --> B
    B --> C
    C --> D
    D --> E
    D --> F
    E --> H
    F --> H
    G --> H
    H --> I
    I --> J
    
    K --> N
    L --> N
    M --> N
    I --> N
    J --> N
    
    N --> O
    O --> P
    
    N --> Q
    Q --> R
    Q --> S
    Q --> T
    P --> T
    
    style A fill:#007AFF,color:#fff
    style B fill:#007AFF,color:#fff
    style C fill:#34C759,color:#fff
    style I fill:#FF9500,color:#fff
    style N fill:#5AC8FA,color:#fff
    style Q fill:#FF2D55,color:#fff
```

### Día 1-2: Setup Inicial del Proyecto

**1. Crear proyecto base en Xcode** (Ver sección "Pasos para Crear el Proyecto en Xcode")
- Tiempo estimado: 2-3 horas
- Crear targets: iOS, macOS, BudgetCore
- Configurar capabilities (iCloud, CloudKit)

**2. Configurar localización**
```bash
# Comandos para verificar configuración
cd BudgetApp
find . -name "*.lproj"  # Debe mostrar en.lproj y es.lproj
```

**3. Crear estructura de carpetas**
- BudgetCore/Models
- BudgetCore/ViewModels
- BudgetCore/Services
- BudgetCore/Utilities/Extensions
- BudgetCore/Utilities/Formatters

### Día 3-4: Modelos de Datos (BudgetCore)

**Orden de creación** (importante por dependencias):

**1. Crear enums primero** - `BudgetCore/Models/Types.swift`
```swift
import Foundation

enum CategoryType: String, Codable {
    case income
    case expenses
    case savings
}

enum TransactionType: String, Codable {
    case income
    case expense
    case saving
}
```

**2. Crear Category.swift** - Con índices para performance
```swift
// Copiar código de sección "Modelos SwiftData"
// Agregar @Attribute(.indexed) según sección "Rendimiento y Optimización"
```

**3. Crear BudgetEntry.swift** - Depends on Category
```swift
// Incluir índices en year, month, modifiedAt
```

**4. Crear Transaction.swift** - Depends on Category
```swift
// Incluir índices en date, type, effectiveDate
```

**5. Crear Settings.swift** - Independiente
```swift
// Sin cambios del modelo base
```

**6. Crear ModelContainer+Shared.swift**
```swift
import Foundation
import SwiftData

extension ModelContainer {
    static func createBudgetContainer() -> ModelContainer {
        let schema = Schema([
            Category.self,
            BudgetEntry.self,
            Transaction.self,
            Settings.self
        ])
        
        let configuration = ModelConfiguration(
            schema: schema,
            isStoredInMemoryOnly: false,
            cloudKitDatabase: .private("iCloud.com.tudominio.BudgetApp")
        )
        
        do {
            return try ModelContainer(for: schema, configurations: [configuration])
        } catch {
            fatalError("Could not create ModelContainer: \(error)")
        }
    }
}
```

**Testing incremental**:
```swift
// BudgetCoreTests/ModelTests.swift
func testCategoryCreation() {
    let category = Category(name: "Salary", type: .income, colorHex: "#93c47d")
    XCTAssertEqual(category.name, "Salary")
    XCTAssertEqual(category.type, .income)
}
```

---

#### 🎓 Concepto Avanzado: @Model Macro Expansion

**¿Por qué importa aquí?**
El macro `@Model` genera automáticamente mucho código que hace posible SwiftData. Entender qué genera ayuda a debuggear problemas y optimizar queries.

**Código Generado por @Model:**
```swift
// LO QUE ESCRIBES:
@Model
class Category {
    var name: String
    var type: CategoryType
    
    init(name: String, type: CategoryType) {
        self.name = name
        self.type = type
    }
}

// LO QUE EL COMPILADOR GENERA (simplificado):
class Category: PersistentModel, Observable {
    // Backing storage
    @ObservationTracked
    @Transient
    private var _$backingData: BackingData<Category>
    
    // Property getters/setters con change tracking
    var name: String {
        get { _$backingData.getValue(for: \.name) }
        set { _$backingData.setValue(for: \.name, to: newValue) }
    }
    
    var type: CategoryType {
        get { _$backingData.getValue(for: \.type) }
        set { _$backingData.setValue(for: \.type, to: newValue) }
    }
    
    // Schema metadata
    static var schemaMetadata: [Schema.PropertyMetadata] {
        [
            .init(name: "name", keypath: \Category.name, defaultValue: nil),
            .init(name: "type", keypath: \Category.type, defaultValue: nil)
        ]
    }
    
    // Relationship management
    var relationships: [any Relationship] { /* ... */ }
    
    // Faulting support (lazy loading)
    var isFault: Bool { /* ... */ }
    func fulfillFault() throws { /* ... */ }
}
```

**Implicaciones:**
- Cada propiedad tiene getter/setter con overhead mínimo
- Change tracking es automático
- Las relationships son lazy por default (faulting)
- Observable integration es gratis

**Debugging:**
```bash
# Ver código generado:
# Build Settings → Other Swift Flags → -Xfrontend -emit-macro-expansion-files
# Luego busca: DerivedData/.../Category-macro-expansion.swift
```

---

#### 🎓 Concepto Avanzado: Schema Evolution y Migrations

**¿Por qué importa aquí?**
Tu modelo cambiará con el tiempo. SwiftData necesita migrar datos antiguos a nuevos schemas.

**Lightweight Migrations (Automáticas):**
```swift
// Versión 1
@Model
class Category {
    var name: String
}

// Versión 2 - LIGHTWEIGHT MIGRATION AUTOMÁTICA
@Model
class Category {
    var name: String
    var colorHex: String = "#000000"  // ✅ Agregar campo con default
}

// SwiftData migra automáticamente si:
// 1. Agregas campo con valor por default
// 2. Eliminas campo
// 3. Renombras campo (con @Attribute(.originalName))
// 4. Cambias tipo compatible (String? a String con default)
```

**Heavyweight Migrations (Manuales):**
```swift
// Versión 1
@Model
class Transaction {
    var amount: Double  // ❌ Double pierde precisión
}

// Versión 2 - Cambio incompatible
@Model
class Transaction {
    var amount: Decimal  // ✅ Mejor para dinero
}

// Migration manual necesaria:
enum SchemaV1: VersionedSchema {
    static var versionIdentifier = Schema.Version(1, 0, 0)
    
    @Model
    class Transaction {
        var amount: Double
    }
}

enum SchemaV2: VersionedSchema {
    static var versionIdentifier = Schema.Version(2, 0, 0)
    
    @Model
    class Transaction {
        var amount: Decimal
    }
}

struct BudgetMigrationPlan: SchemaMigrationPlan {
    static var schemas: [any VersionedSchema.Type] {
        [SchemaV1.self, SchemaV2.self]
    }
    
    static var stages: [MigrationStage] {
        [migrateV1toV2]
    }
    
    static let migrateV1toV2 = MigrationStage.custom(
        fromVersion: SchemaV1.self,
        toVersion: SchemaV2.self,
        willMigrate: nil,
        didMigrate: { context in
            // Migrar Double a Decimal
            let transactions = try context.fetch(FetchDescriptor<Transaction>())
            for transaction in transactions {
                // SwiftData usa old/new versions automáticamente
            }
        }
    )
}

// Usar en ModelContainer:
ModelConfiguration(schema: Schema.Version(2, 0, 0), migrationPlan: BudgetMigrationPlan.self)
```

**Best Practices:**
1. Siempre usa Decimal para dinero (no Double/Float)
2. Agrega fields con defaults cuando sea posible
3. Usa @Attribute(.originalName("oldName")) para renames
4. Test migrations con datos reales antes de release

---

#### 🎓 Concepto Avanzado: Relationship Performance

**¿Por qué importa aquí?**
Las relationships en SwiftData son lazy por default (faulting). Entender esto es crucial para performance.

**Faulting Explained:**
```swift
@Model
class Category {
    var name: String
    
    // Esta relationship NO carga transactions automáticamente
    @Relationship(deleteRule: .cascade)
    var transactions: [Transaction] = []
}

// Cuando haces esto:
let category = try await dataService.fetchCategory()
print(category.name)  // ✅ Rápido - dato ya cargado

// Primera vez que accedes transactions:
print(category.transactions.count)  // ⚠️ FAULT - dispara query a DB
// Las siguientes veces son rápidas - ya está cargado
```

**Prefetching para Performance:**
```swift
// ❌ N+1 Query Problem
let categories = try context.fetch(FetchDescriptor<Category>())
for category in categories {
    print("\(category.name): \(category.transactions.count)")
    // ⚠️ 1 query por category = 1 + N queries total
}

// ✅ Solución: Prefetch
let descriptor = FetchDescriptor<Category>()
descriptor.relationshipKeyPathsForPrefetching = [\.transactions]

let categories = try context.fetch(descriptor)
for category in categories {
    print("\(category.name): \(category.transactions.count)")
    // ✅ Solo 2 queries: 1 para categories, 1 para transactions
}
```

**Delete Rules Profundos:**
```swift
@Model
class Category {
    // DENY: No se puede eliminar si tiene transactions
    @Relationship(deleteRule: .deny)
    var transactions: [Transaction] = []
    // Uso: Proteger datos críticos
    
    // NULLIFY: Pone nil en transaction.category
    @Relationship(deleteRule: .nullify, inverse: \Transaction.category)
    var transactions: [Transaction] = []
    // Uso: Mantener transactions pero sin categoría
    
    // CASCADE: Elimina todas las transactions
    @Relationship(deleteRule: .cascade, inverse: \Transaction.category)
    var transactions: [Transaction] = []
    // Uso: Eliminar todo junto (nuestra app)
}
```

**Inverse Relationships:**
```swift
// SIEMPRE define ambos lados con inverse
@Model
class Category {
    @Relationship(deleteRule: .cascade, inverse: \Transaction.category)
    var transactions: [Transaction] = []
}

@Model
class Transaction {
    var category: Category?  // SwiftData infiere inverse automáticamente
}

// Beneficios:
// 1. Consistencia automática (actualiza ambos lados)
// 2. Mejor performance (SwiftData optimiza queries)
// 3. Evita bugs sutiles de sincronización
```

---

#### 🎓 Concepto Avanzado: Index Strategies

**¿Por qué importa aquí?**
Los índices aceleran queries dramáticamente pero ocupan espacio. Debes indexar campos que se usan en WHERE/ORDER BY.

**Qué Indexar:**
```swift
@Model
class Transaction {
    @Attribute(.unique) var id: UUID  // ✅ Unique index automático
    
    // ✅ Indexar: usado en WHERE clauses frecuentemente
    @Attribute(.indexed) var date: Date
    @Attribute(.indexed) var type: TransactionType
    
    // ✅ Indexar: usado en ORDER BY
    @Attribute(.indexed) var effectiveDate: Date
    
    // ❌ NO indexar: solo se muestra, no se filtra/ordena
    var notes: String?
    
    // ❌ NO indexar: baja cardinalidad (pocos valores únicos)
    var isReconciled: Bool
}

// Composite indexes (próximamente en SwiftData)
// @Attribute(.indexed(on: [\.date, \.type]))
```

**Impact Measurement:**
```swift
// Medir queries con Instruments:
// 1. Product → Profile
// 2. Seleccionar "Core Data" instrument
// 3. Buscar "Fetch" operations
// 4. Ver "Fetch Count" y "Total Time"

// Sin índice en date:
let descriptor = FetchDescriptor<Transaction>(
    predicate: #Predicate { $0.date >= startDate }
)
// Instruments muestra: 100ms, full table scan

// Con @Attribute(.indexed) en date:
// Instruments muestra: 5ms, index scan

// Mejora: 20x más rápido
```

**Trade-offs:**
- **Pros**: Queries 10-100x más rápidas
- **Cons**: 
  - Inserts/updates ~10% más lentos
  - Usa ~20% más espacio en disco
  - Cada índice cuesta memoria

**Regla general para nuestra app:**
- Indexar: id, date, year, month, type
- NO indexar: name, notes, description, color

---

#### 🎓 Concepto Avanzado: Batch Operations

**¿Por qué importa aquí?**
Insertar/actualizar muchos objetos uno por uno es lento. Batch operations son 10-100x más rápidas.

**Batch Insert:**
```swift
// ❌ LENTO: Uno por uno (1000 transactions = ~10 segundos)
for data in transactionData {
    let transaction = Transaction(/* ... */)
    modelContext.insert(transaction)
    try modelContext.save()  // Save en cada iteración
}

// ✅ RÁPIDO: Batch (1000 transactions = ~0.5 segundos)
for data in transactionData {
    let transaction = Transaction(/* ... */)
    modelContext.insert(transaction)
}
try modelContext.save()  // Save UNA VEZ al final

// Mejora: 20x más rápido
```

**Batch Update (futuro SwiftData):**
```swift
// Actualmente necesitas:
let transactions = try context.fetch(
    FetchDescriptor<Transaction>(
        predicate: #Predicate { $0.category == oldCategory }
    )
)
for transaction in transactions {
    transaction.category = newCategory
}
try context.save()

// En el futuro (Core Data tiene esto):
// let batchUpdate = BatchUpdateRequest<Transaction>()
// batchUpdate.predicate = #Predicate { $0.category == oldCategory }
// batchUpdate.propertiesToUpdate = [\.category: newCategory]
// try context.execute(batchUpdate)
```

**Batch Delete:**
```swift
// ❌ LENTO
let oldTransactions = try context.fetch(descriptor)
for transaction in oldTransactions {
    context.delete(transaction)
}
try context.save()

// ✅ RÁPIDO: Batch delete
try context.delete(model: Transaction.self, where: #Predicate {
    $0.date < cutoffDate
})
try context.save()
```

---

#### 🎓 Concepto Avanzado: CloudKit Integration

**¿Por qué importa aquí?**
SwiftData + CloudKit sync es casi gratis, pero necesitas entender conflict resolution.

**Setup Básico:**
```swift
let configuration = ModelConfiguration(
    schema: schema,
    isStoredInMemoryOnly: false,
    // ✅ Private database: solo el usuario puede acceder
    cloudKitDatabase: .private("iCloud.com.tudominio.BudgetApp")
    
    // Alternativas:
    // .shared("iCloud...") - Compartir con otros usuarios
    // .none - Sin CloudKit
)
```

**Conflict Resolution:**
```swift
// SwiftData resuelve conflictos automáticamente con CKMergePolicy
// Opciones (configurar en ModelConfiguration):

// 1. .error - Falla si hay conflicto (no recomendado)
// 2. .overwriteLocals - Server wins (default)
// 3. .overwriteRemote - Local wins
// 4. .mergeByProperty - Merge field by field

// Para nuestra app (budget tracking):
let configuration = ModelConfiguration(
    // ...
    cloudKitDatabase: .private("iCloud.com.tudominio.BudgetApp")
)
// Default (overwriteLocals) es bueno porque:
// - Latest device wins
// - User ve cambios más recientes
```

**Manual Conflict Handling:**
```swift
// Escuchar conflictos:
NotificationCenter.default.addObserver(
    forName: NSPersistentCloudKitContainer.eventChangedNotification,
    object: nil,
    queue: nil
) { notification in
    if let event = notification.userInfo?[NSPersistentCloudKitContainer.eventNotificationUserInfoKey] as? NSPersistentCloudKitContainer.Event {
        
        if event.error != nil {
            // Handle conflict
            print("CloudKit error: \(event.error!)")
        }
    }
}
```

**Network Handling:**
```swift
@Observable
class SyncStatus {
    var isSyncing = false
    var lastSyncDate: Date?
    var syncError: Error?
    
    func observeSync() {
        // SwiftData sync es automático
        // Solo necesitas observar NotificationCenter para status
        NotificationCenter.default.addObserver(
            forName: NSPersistentCloudKitContainer.eventChangedNotification,
            object: nil,
            queue: .main
        ) { [weak self] notification in
            self?.updateSyncStatus(notification)
        }
    }
}
```

**Best Practices:**
1. Test con múltiples devices
2. Handle network interruptions gracefully
3. Show sync status en UI
4. Use `@Attribute(.preserveValueOnDeletion)` para soft deletes

---

#### 🎓 Concepto Avanzado: ModelActor Pattern

**¿Por qué importa aquí?**
ModelContext no es thread-safe. ModelActor pattern garantiza thread safety.

**Sin ModelActor (Peligroso):**
```swift
// ❌ CRASH POTENTIAL
actor DataService {
    let modelContext: ModelContext  // ⚠️ No thread-safe
    
    func fetchData() async throws -> [Category] {
        // Múltiples tasks pueden acceder modelContext simultáneamente
        try modelContext.fetch(FetchDescriptor<Category>())
    }
}
```

**Con ModelActor (Seguro):**
```swift
// ✅ THREAD-SAFE
@ModelActor
actor DataService {
    // @ModelActor provee:
    // - var modelExecutor: ModelExecutor
    // - var modelContainer: ModelContainer
    
    func fetchCategories() throws -> [Category] {
        // modelContext es accesible y thread-safe
        try modelContext.fetch(FetchDescriptor<Category>())
    }
    
    func addCategory(_ category: Category) throws {
        modelContext.insert(category)
        try modelContext.save()
    }
}

// Usar:
let service = DataService(modelContainer: container)
let categories = try await service.fetchCategories()
```

**Custom ModelActor:**
```swift
@ModelActor
actor TransactionProcessor {
    // Custom initialization
    init(modelContainer: ModelContainer, batchSize: Int = 100) {
        self.batchSize = batchSize
        modelExecutor = DefaultSerialModelExecutor(modelContext: ModelContext(modelContainer))
    }
    
    let batchSize: Int
    
    func processBatch(_ transactions: [TransactionData]) throws {
        // Background processing thread-safe
        for data in transactions {
            let transaction = Transaction(data: data)
            modelContext.insert(transaction)
        }
        try modelContext.save()
    }
}
```

**Cuándo Usar:**
- ✅ Background processing
- ✅ Import/export operations
- ✅ Heavy calculations con database access
- ❌ Simple CRUD en main thread (usa ModelContext directamente)

**Referencias:**
- WWDC 2023: "Build an app with SwiftData"
- WWDC 2024: "What's new in SwiftData"

---

### Día 5-7: Servicios Core (BudgetCore/Services)

**1. DataService.swift - Implementación completa**

```swift
import Foundation
import SwiftData

actor DataService {
    private let modelContext: ModelContext
    
    init(modelContext: ModelContext) {
        self.modelContext = modelContext
    }
    
    // MARK: - Category Operations
    
    func fetchCategories() async throws -> [Category] {
        let descriptor = FetchDescriptor<Category>(
            sortBy: [SortDescriptor(\.order)]
        )
        return try modelContext.fetch(descriptor)
    }
    
    func fetchCategoriesByType(_ type: CategoryType) async throws -> [Category] {
        let descriptor = FetchDescriptor<Category>(
            predicate: #Predicate { $0.type == type },
            sortBy: [SortDescriptor(\.order)]
        )
        return try modelContext.fetch(descriptor)
    }
    
    func addCategory(_ category: Category) async throws {
        modelContext.insert(category)
        try modelContext.save()
    }
    
    func updateCategory(_ category: Category) async throws {
        try modelContext.save()
    }
    
    func deleteCategory(_ category: Category) async throws {
        modelContext.delete(category)
        try modelContext.save()
    }
    
    // MARK: - BudgetEntry Operations
    
    func fetchBudgetEntries(year: Int, month: Int? = nil) async throws -> [BudgetEntry] {
        var predicate: Predicate<BudgetEntry>
        
        if let month = month {
            predicate = #Predicate { entry in
                entry.year == year && entry.month == month
            }
        } else {
            predicate = #Predicate { entry in
                entry.year == year
            }
        }
        
        let descriptor = FetchDescriptor<BudgetEntry>(
            predicate: predicate,
            sortBy: [SortDescriptor(\.month)]
        )
        
        return try modelContext.fetch(descriptor)
    }
    
    func addBudgetEntry(_ entry: BudgetEntry) async throws {
        modelContext.insert(entry)
        try modelContext.save()
    }
    
    func updateBudgetEntry(_ entry: BudgetEntry) async throws {
        entry.modifiedAt = Date()
        try modelContext.save()
    }
    
    func deleteBudgetEntry(_ entry: BudgetEntry) async throws {
        modelContext.delete(entry)
        try modelContext.save()
    }
    
    // MARK: - Transaction Operations
    
    func fetchTransactions(
        from startDate: Date? = nil,
        to endDate: Date? = nil,
        type: TransactionType? = nil,
        category: Category? = nil
    ) async throws -> [Transaction] {
        var predicates: [Predicate<Transaction>] = []
        
        if let startDate = startDate {
            predicates.append(#Predicate { $0.date >= startDate })
        }
        
        if let endDate = endDate {
            predicates.append(#Predicate { $0.date <= endDate })
        }
        
        if let type = type {
            predicates.append(#Predicate { $0.type == type })
        }
        
        let descriptor = FetchDescriptor<Transaction>(
            sortBy: [SortDescriptor(\.date, order: .reverse)]
        )
        
        var transactions = try modelContext.fetch(descriptor)
        
        // Filter by category (relationships not supported in predicates yet)
        if let category = category {
            transactions = transactions.filter { $0.category?.id == category.id }
        }
        
        return transactions
    }
    
    func fetchTransactionsPaginated(
        offset: Int = 0,
        limit: Int = 50
    ) async throws -> [Transaction] {
        let descriptor = FetchDescriptor<Transaction>(
            sortBy: [SortDescriptor(\.date, order: .reverse)]
        )
        
        let transactions = try modelContext.fetch(descriptor)
        let start = offset
        let end = min(offset + limit, transactions.count)
        
        guard start < transactions.count else { return [] }
        
        return Array(transactions[start..<end])
    }
    
    func addTransaction(_ transaction: Transaction) async throws {
        modelContext.insert(transaction)
        try modelContext.save()
    }
    
    func updateTransaction(_ transaction: Transaction) async throws {
        try modelContext.save()
    }
    
    func deleteTransaction(_ transaction: Transaction) async throws {
        modelContext.delete(transaction)
        try modelContext.save()
    }
    
    // MARK: - Settings Operations
    
    func fetchSettings() async throws -> Settings {
        let descriptor = FetchDescriptor<Settings>()
        let settings = try modelContext.fetch(descriptor)
        
        if let existing = settings.first {
            return existing
        } else {
            // Create default settings
            let newSettings = Settings()
            modelContext.insert(newSettings)
            try modelContext.save()
            return newSettings
        }
    }
    
    func updateSettings(_ settings: Settings) async throws {
        try modelContext.save()
    }
    
    // MARK: - Batch Operations
    
    func batchInsertTransactions(_ transactions: [Transaction]) async throws {
        for transaction in transactions {
            modelContext.insert(transaction)
        }
        try modelContext.save()
    }
    
    func deleteAllData() async throws {
        // Use with caution - for testing only
        try modelContext.delete(model: Category.self)
        try modelContext.delete(model: BudgetEntry.self)
        try modelContext.delete(model: Transaction.self)
        try modelContext.save()
    }
}
```

**2. CalculationService.swift**
```swift
import Foundation
import SwiftData

@Observable
class CalculationService {
    private var cachedTotals: [String: Decimal] = [:]
    private var cacheTimestamp: [String: Date] = [:]
    private let cacheExpiration: TimeInterval = 60
    
    func totalForMonth(
        _ month: Int,
        year: Int,
        type: CategoryType,
        entries: [BudgetEntry]
    ) -> Decimal {
        let cacheKey = "\(year)-\(month)-\(type.rawValue)"
        
        if let cached = cachedTotals[cacheKey],
           let timestamp = cacheTimestamp[cacheKey],
           Date().timeIntervalSince(timestamp) < cacheExpiration {
            return cached
        }
        
        let total = entries
            .filter { $0.year == year && $0.month == month }
            .filter { $0.category?.type == type }
            .reduce(Decimal.zero) { $0 + $1.plannedAmount }
        
        cachedTotals[cacheKey] = total
        cacheTimestamp[cacheKey] = Date()
        
        return total
    }
    
    func totalForYear(_ year: Int, type: CategoryType, entries: [BudgetEntry]) -> Decimal {
        entries
            .filter { $0.year == year }
            .filter { $0.category?.type == type }
            .reduce(Decimal.zero) { $0 + $1.plannedAmount }
    }
    
    func balanceForMonth(_ month: Int, year: Int, entries: [BudgetEntry]) -> Decimal {
        let income = totalForMonth(month, year: year, type: .income, entries: entries)
        let expenses = totalForMonth(month, year: year, type: .expenses, entries: entries)
        let savings = totalForMonth(month, year: year, type: .savings, entries: entries)
        
        return income - expenses - savings
    }
    
    func calculateRunningBalance(transactions: [Transaction], startingBalance: Decimal = 0) -> Decimal {
        var balance = startingBalance
        
        for transaction in transactions.sorted(by: { $0.date < $1.date }) {
            switch transaction.type {
            case .income:
                balance += transaction.amount
            case .expense:
                balance -= transaction.amount
            case .saving:
                balance -= transaction.amount
            }
        }
        
        return balance
    }
    
    func invalidateCache() {
        cachedTotals.removeAll()
        cacheTimestamp.removeAll()
    }
}
```

**Testing incremental**:
```swift
// Test DataService
func testFetchCategories() async throws {
    let service = DataService(modelContext: testContext)
    let categories = try await service.fetchCategories()
    XCTAssertNotNil(categories)
}
```

---

#### 🎓 Concepto Avanzado: Actor Isolation en Profundidad

**¿Por qué importa aquí?**
Los Actors garantizan thread safety automáticamente. DataService como actor es perfecto para operaciones de DB concurrentes.

**Actor Basics:**
```swift
actor DataService {
    // Todas las propiedades son aisladas (isolated)
    private let modelContext: ModelContext  // Solo accesible dentro del actor
    private var cache: [String: Any] = [:]  // Thread-safe automáticamente
    
    // Métodos por default son isolated
    func fetchData() async throws -> [Category] {
        // ✅ Acceso a modelContext es seguro
        // Solo un Task puede ejecutar este código a la vez
        try modelContext.fetch(FetchDescriptor<Category>())
    }
    
    // nonisolated: puede ser llamado sin await
    nonisolated func getCachedValue() -> String {
        // ❌ ERROR: no puede acceder propiedades isolated
        // return cache["key"]  
        
        // ✅ Solo puede acceder datos nonisolated
        return "static value"
    }
}

// Llamar métodos del actor:
let service = DataService(modelContext: context)
let data = try await service.fetchData()  // await obligatorio
```

**Sendable Protocol:**
```swift
// Sendable: tipos que pueden cruzar actor boundaries seguros
struct Category: Sendable {  // ✅ Struct es Sendable
    let name: String
    let id: UUID
}

class MutableCategory {  // ❌ Class no es Sendable por default
    var name: String
}

actor DataService {
    // ✅ Puede retornar Sendable
    func fetchCategories() async -> [Category] {
        // ...
    }
    
    // ❌ WARNING: Retornar non-Sendable
    func fetchMutableCategories() async -> [MutableCategory] {
        // Compilador advierte sobre posibles race conditions
    }
}

// Hacer Class Sendable:
final class SafeCategory: @unchecked Sendable {
    // @unchecked Sendable = "confío en que esto es thread-safe"
    private let lock = NSLock()
    private var _name: String
    
    var name: String {
        get {
            lock.lock()
            defer { lock.unlock() }
            return _name
        }
        set {
            lock.lock()
            defer { lock.unlock() }
            _name = newValue
        }
    }
}
```

**Actor Reentrancy:**
```swift
actor DataService {
    private var counter = 0
    
    func incrementTwice() async {
        await increment()  // Suspende aquí
        // ⚠️ REENTRANCY: otro Task puede ejecutar mientras esperamos
        await increment()  // Suspende aquí también
        
        // counter podría no ser 2 si otro Task lo modificó
    }
    
    func increment() async {
        counter += 1
    }
}

// Solución: No suspender en medio de operaciones críticas
actor DataService {
    private var counter = 0
    
    func incrementTwice() {
        // ✅ Sin await = atómico
        counter += 1
        counter += 1
        // Garantizado que counter += 2
    }
}
```

**Actor Hopping:**
```swift
@MainActor
class ViewModel {
    func updateUI() async {
        // Estamos en Main thread
        let data = await dataService.fetchData()  // Salta a DataService actor
        // Regresa a Main thread
        self.data = data  // Actualiza UI
    }
}

// Performance cost de actor hopping:
// - Cada await = context switch (~microsegundos)
// - Minimize hops en hot paths

// ❌ LENTO: Muchos hops
for category in categories {
    await dataService.save(category)  // N context switches
}

// ✅ RÁPIDO: Un hop
await dataService.batchSave(categories)  // 1 context switch
```

---

#### 🎓 Concepto Avanzado: Structured Concurrency

**¿Por qué importa aquí?**
Structured concurrency previene task leaks y simplifica cancelación.

**TaskGroup para Paralelismo:**
```swift
actor DataService {
    func fetchAllData() async throws -> (categories: [Category], transactions: [Transaction], entries: [BudgetEntry]) {
        // ✅ TaskGroup: ejecuta tasks en paralelo
        try await withThrowingTaskGroup(of: DataType.self) { group in
            var categories: [Category] = []
            var transactions: [Transaction] = []
            var entries: [BudgetEntry] = []
            
            // Agregar 3 tasks paralelos
            group.addTask {
                .categories(try await self.fetchCategories())
            }
            group.addTask {
                .transactions(try await self.fetchTransactions())
            }
            group.addTask {
                .entries(try await self.fetchBudgetEntries())
            }
            
            // Recolectar resultados
            for try await result in group {
                switch result {
                case .categories(let data):
                    categories = data
                case .transactions(let data):
                    transactions = data
                case .entries(let data):
                    entries = data
                }
            }
            
            return (categories, transactions, entries)
        }
    }
}

enum DataType {
    case categories([Category])
    case transactions([Transaction])
    case entries([BudgetEntry])
}
```

**async let para Tasks Independientes:**
```swift
func fetchData() async throws {
    // async let: syntax sugar para tasks paralelos
    async let categories = dataService.fetchCategories()
    async let transactions = dataService.fetchTransactions()
    async let entries = dataService.fetchBudgetEntries()
    
    // Await all - bloquea hasta que todos terminen
    let (cats, trans, ents) = try await (categories, transactions, entries)
    
    // Si uno falla, los otros se cancelan automáticamente
}
```

**Task Cancellation:**
```swift
@Observable
class ViewModel {
    private var loadTask: Task<Void, Never>?
    
    func loadData() {
        // Cancelar task anterior
        loadTask?.cancel()
        
        loadTask = Task {
            do {
                // Check cancelación frecuentemente
                try Task.checkCancellation()  // Throws si cancelado
                
                let data = try await dataService.fetchData()
                
                // O usar isCancelled
                guard !Task.isCancelled else { return }
                
                await MainActor.run {
                    self.data = data
                }
            } catch is CancellationError {
                // Handle cancellation
                print("Task was cancelled")
            } catch {
                print("Error: \(error)")
            }
        }
    }
    
    func cancel() {
        loadTask?.cancel()
    }
}

// Task con timeout:
func fetchWithTimeout() async throws -> [Category] {
    try await withThrowingTaskGroup(of: [Category].self) { group in
        // Task 1: La operación real
        group.addTask {
            try await self.fetchCategories()
        }
        
        // Task 2: Timeout
        group.addTask {
            try await Task.sleep(nanoseconds: 5_000_000_000)  // 5 segundos
            throw TimeoutError()
        }
        
        // El primero que termine gana
        let result = try await group.next()!
        group.cancelAll()  // Cancela el otro
        return result
    }
}
```

**Task Priority:**
```swift
// Prioridades disponibles:
// .high (userInitiated)
// .medium (default)
// .low (utility)
// .background

// Uso:
Task(priority: .high) {
    // UI critical work
    await updateUI()
}

Task(priority: .background) {
    // Background cleanup
    await cleanupCache()
}

// Priority inheritance:
Task(priority: .high) {
    // Esta tarea es .high
    await dataService.fetchData()  
    // dataService.fetchData() hereda .high priority
}
```

---

#### 🎓 Concepto Avanzado: Error Handling Strategies

**¿Por qué importa aquí?**
Errores bien tipados hacen la app más robusta y debuggable.

**Typed Errors:**
```swift
enum DataServiceError: Error, LocalizedError {
    case notFound(String)
    case invalidData(String)
    case databaseError(Error)
    case networkUnavailable
    
    var errorDescription: String? {
        switch self {
        case .notFound(let id):
            return "Item with ID \(id) not found"
        case .invalidData(let reason):
            return "Invalid data: \(reason)"
        case .databaseError(let error):
            return "Database error: \(error.localizedDescription)"
        case .networkUnavailable:
            return "Network is unavailable"
        }
    }
    
    var recoverySuggestion: String? {
        switch self {
        case .networkUnavailable:
            return "Please check your internet connection"
        case .databaseError:
            return "Try restarting the app"
        default:
            return nil
        }
    }
}

// Usar:
actor DataService {
    func fetchCategory(id: UUID) async throws -> Category {
        let descriptor = FetchDescriptor<Category>(
            predicate: #Predicate { $0.id == id }
        )
        
        let categories = try modelContext.fetch(descriptor)
        
        guard let category = categories.first else {
            throw DataServiceError.notFound(id.uuidString)
        }
        
        return category
    }
}
```

**Result Type:**
```swift
// Para APIs que no usan throws
actor DataService {
    func fetchCategoriesSafe() async -> Result<[Category], DataServiceError> {
        do {
            let categories = try await fetchCategories()
            return .success(categories)
        } catch let error as DataServiceError {
            return .failure(error)
        } catch {
            return .failure(.databaseError(error))
        }
    }
}

// Usar:
let result = await dataService.fetchCategoriesSafe()
switch result {
case .success(let categories):
    print("Got \(categories.count) categories")
case .failure(let error):
    print("Error: \(error.localizedDescription)")
}

// Chain results:
let finalResult = await dataService.fetchCategoriesSafe()
    .flatMap { categories in
        // Process categories
        return .success(categories.filter { $0.isActive })
    }
```

**Error Recovery:**
```swift
actor DataService {
    func fetchWithRetry<T>(
        maxAttempts: Int = 3,
        operation: @escaping () async throws -> T
    ) async throws -> T {
        var lastError: Error?
        
        for attempt in 1...maxAttempts {
            do {
                return try await operation()
            } catch {
                lastError = error
                print("Attempt \(attempt) failed: \(error)")
                
                // Exponential backoff
                let delay = UInt64(pow(2.0, Double(attempt)) * 1_000_000_000)
                try? await Task.sleep(nanoseconds: delay)
            }
        }
        
        throw lastError!
    }
}

// Usar:
let categories = try await dataService.fetchWithRetry {
    try await self.fetchCategories()
}
```

---

#### 🎓 Concepto Avanzado: Caching Strategies

**¿Por qué importa aquí?**
Cache reduce queries a DB y mejora performance dramáticamente.

**Actor-Isolated Cache:**
```swift
actor DataService {
    // Cache es thread-safe porque está en actor
    private var categoriesCache: [Category]?
    private var cacheTimestamp: Date?
    private let cacheExpiration: TimeInterval = 300  // 5 minutos
    
    func fetchCategories(forceRefresh: Bool = false) async throws -> [Category] {
        // Check cache
        if !forceRefresh,
           let cached = categoriesCache,
           let timestamp = cacheTimestamp,
           Date().timeIntervalSince(timestamp) < cacheExpiration {
            return cached
        }
        
        // Fetch from DB
        let categories = try modelContext.fetch(FetchDescriptor<Category>())
        
        // Update cache
        categoriesCache = categories
        cacheTimestamp = Date()
        
        return categories
    }
    
    func invalidateCache() {
        categoriesCache = nil
        cacheTimestamp = nil
    }
}
```

**NSCache para Memory Management:**
```swift
@Observable
class CachedDataService {
    // NSCache automáticamente libera memoria bajo presión
    private let cache = NSCache<NSString, CacheEntry>()
    
    init() {
        // Configurar límites
        cache.countLimit = 100  // Max 100 items
        cache.totalCostLimit = 50_000_000  // Max 50MB
    }
    
    func getCachedImage(url: String) async -> UIImage? {
        let key = url as NSString
        
        // Check cache
        if let entry = cache.object(forKey: key) {
            return entry.image
        }
        
        // Download
        guard let image = await downloadImage(url: url) else {
            return nil
        }
        
        // Cache con cost (tamaño aproximado)
        let entry = CacheEntry(image: image)
        cache.setObject(entry, forKey: key, cost: image.estimatedSize)
        
        return image
    }
}

class CacheEntry {
    let image: UIImage
    let timestamp: Date
    
    init(image: UIImage) {
        self.image = image
        self.timestamp = Date()
    }
}
```

**Cache Invalidation:**
```swift
actor DataService {
    private var cache: [String: CachedValue] = [:]
    
    struct CachedValue {
        let data: Any
        let timestamp: Date
        let dependencies: Set<String>  // Cache keys que dependen de este
    }
    
    func set(_ key: String, value: Any, dependencies: Set<String> = []) {
        cache[key] = CachedValue(
            data: value,
            timestamp: Date(),
            dependencies: dependencies
        )
    }
    
    func invalidate(_ key: String) {
        // Invalidar este key
        cache.removeValue(forKey: key)
        
        // Invalidar todos los dependientes
        for (cacheKey, cached) in cache where cached.dependencies.contains(key) {
            cache.removeValue(forKey: cacheKey)
        }
    }
}

// Uso:
await dataService.set("categories", value: categories)
await dataService.set("income_total", value: total, dependencies: ["categories"])

// Cuando categories cambia:
await dataService.invalidate("categories")  // También invalida "income_total"
```

**References:**
- WWDC 2021: "Explore structured concurrency in Swift"
- WWDC 2022: "Eliminate data races using Swift Concurrency"

---

### Día 8-10: Utilities y Extensions

**1. Constants.swift**
```swift
import SwiftUI

enum Constants {
    // Colors
    static let incomeColor = Color("IncomeColor")
    static let expensesColor = Color("ExpensesColor")
    static let savingsColor = Color("SavingsColor")
    
    // Spacing
    enum Spacing {
        static let xs: CGFloat = 4
        static let sm: CGFloat = 8
        static let md: CGFloat = 12
        static let regular: CGFloat = 16
        static let lg: CGFloat = 20
        static let xl: CGFloat = 24
    }
    
    // Months
    static let monthNames = [
        "month.january".localized,
        "month.february".localized,
        // ... rest
    ]
    
    static let monthAbbreviations = [
        "month.jan".localized,
        "month.feb".localized,
        // ... rest
    ]
    
    // Default categories
    static let defaultIncomeCategories = [
        "category.employment".localized,
        "category.dividends".localized,
        // ... rest
    ]
}
```

**2. String+Localization.swift** (ya está en la sección de i18n)

**3. Date+Extensions.swift**
```swift
import Foundation

extension Date {
    func formatted(style: DateFormatter.Style = .medium) -> String {
        let formatter = DateFormatter()
        formatter.dateStyle = style
        formatter.locale = Locale.current
        return formatter.string(from: self)
    }
    
    var startOfMonth: Date {
        Calendar.current.date(from: Calendar.current.dateComponents([.year, .month], from: self))!
    }
    
    var endOfMonth: Date {
        Calendar.current.date(byAdding: DateComponents(month: 1, day: -1), to: startOfMonth)!
    }
}
```

**4. Decimal+Extensions.swift**
```swift
import Foundation

extension Decimal {
    func formatted(locale: Locale = .current, currency: String = "USD") -> String {
        let formatter = NumberFormatter()
        formatter.numberStyle = .currency
        formatter.locale = locale
        formatter.currencyCode = currency
        formatter.maximumFractionDigits = 2
        return formatter.string(from: self as NSDecimalNumber) ?? "$0.00"
    }
}
```

---

#### 🎓 Concepto Avanzado: Property Wrappers Custom

**¿Por qué importa aquí?**
Property wrappers permiten encapsular lógica reutilizable para propiedades. Son la base de @State, @Binding, @Published, etc.

**Crear un Property Wrapper:**
```swift
// Wrapper que clamp valores a un rango
@propertyWrapper
struct Clamped<Value: Comparable> {
    private var value: Value
    private let range: ClosedRange<Value>
    
    init(wrappedValue: Value, _ range: ClosedRange<Value>) {
        self.range = range
        self.value = min(max(wrappedValue, range.lowerBound), range.upperBound)
    }
    
    var wrappedValue: Value {
        get { value }
        set { value = min(max(newValue, range.lowerBound), range.upperBound) }
    }
}

// Uso:
struct BudgetSettings {
    @Clamped(0...100) var savingsPercentage: Int = 20
    
    mutating func set Savings(_ value: Int) {
        savingsPercentage = value  // Automáticamente clamped
    }
}

var settings = BudgetSettings()
settings.savingsPercentage = 150  // Se guarda como 100
```

**Property Wrapper con Projection:**
```swift
@propertyWrapper
struct Validated<Value> {
    private var value: Value
    private let validation: (Value) -> Bool
    
    var isValid: Bool  // Projected value
    
    init(wrappedValue: Value, validation: @escaping (Value) -> Bool) {
        self.value = wrappedValue
        self.validation = validation
        self.isValid = validation(wrappedValue)
    }
    
    var wrappedValue: Value {
        get { value }
        set {
            value = newValue
            isValid = validation(newValue)
        }
    }
    
    // El $ accede a projectedValue
    var projectedValue: Bool {
        isValid
    }
}

// Uso:
struct Transaction {
    @Validated(validation: { $0 > 0 })
    var amount: Decimal = 0
    
    func save() {
        if $amount {  // Acceder a projection con $
            print("Valid amount")
        } else {
            print("Invalid amount")
        }
    }
}
```

**Wrapper Async:**
```swift
@propertyWrapper
struct Async<Value> {
    private var task: Task<Value, Never>?
    private var cachedValue: Value?
    
    let load: () async -> Value
    
    init(load: @escaping () async -> Value) {
        self.load = load
    }
    
    var wrappedValue: Value? {
        get {
            if let cached = cachedValue {
                return cached
            }
            
            if task == nil {
                task = Task {
                    let value = await load()
                    cachedValue = value
                    return value
                }
            }
            
            return nil
        }
    }
    
    mutating func refresh() {
        task?.cancel()
        task = nil
        cachedValue = nil
    }
}

// Uso:
struct ViewModel {
    @Async(load: { await APIService.fetchData() })
    var data: [Item]?
}
```

---

#### 🎓 Concepto Avanzado: Result Builders Internals

**¿Por qué importa aquí?**
Result builders (como @ViewBuilder) permiten crear DSLs declarativos. Son la magia detrás de la sintaxis de SwiftUI.

**Crear un Result Builder:**
```swift
@resultBuilder
struct ArrayBuilder<Element> {
    // Construir desde expresión única
    static func buildBlock(_ components: Element...) -> [Element] {
        components
    }
    
    // Soporte para if
    static func buildOptional(_ component: [Element]?) -> [Element] {
        component ?? []
    }
    
    // Soporte para if-else
    static func buildEither(first component: [Element]) -> [Element] {
        component
    }
    
    static func buildEither(second component: [Element]) -> [Element] {
        component
    }
    
    // Soporte para arrays
    static func buildArray(_ components: [[Element]]) -> [Element] {
        components.flatMap { $0 }
    }
}

// Usar:
func makeArray<T>(@ArrayBuilder<T> builder: () -> [T]) -> [T] {
    builder()
}

let numbers = makeArray {
    1
    2
    if Bool.random() {
        3
    }
    for i in 4...6 {
        i
    }
}  // [1, 2, maybe 3, 4, 5, 6]
```

**Result Builder Avanzado:**
```swift
@resultBuilder
struct BudgetBuilder {
    // Category entries
    struct CategoryEntry {
        let name: String
        let amount: Decimal
    }
    
    // Construir blocks
    static func buildBlock(_ components: CategoryEntry...) -> [CategoryEntry] {
        components
    }
    
    // Expresiones individuales
    static func buildExpression(_ name: String) -> CategoryEntry {
        CategoryEntry(name: name, amount: 0)
    }
    
    static func buildExpression(_ tuple: (String, Decimal)) -> CategoryEntry {
        CategoryEntry(name: tuple.0, amount: tuple.1)
    }
    
    // Control flow
    static func buildOptional(_ component: [CategoryEntry]?) -> [CategoryEntry] {
        component ?? []
    }
    
    static func buildEither(first component: [CategoryEntry]) -> [CategoryEntry] {
        component
    }
    
    static func buildEither(second component: [CategoryEntry]) -> [CategoryEntry] {
        component
    }
}

// Usar:
func createBudget(@BudgetBuilder builder: () -> [BudgetBuilder.CategoryEntry]) -> [BudgetBuilder.CategoryEntry] {
    builder()
}

let budget = createBudget {
    "Salary"
    ("Rent", 1500)
    ("Food", 500)
    
    if shouldIncludeSavings {
        ("Savings", 1000)
    }
}
```

---

#### 🎓 Concepto Avanzado: Protocol-Oriented Design

**¿Por qué importa aquí?**
Los protocols permiten abstracción sin herencia, facilitando testing y reusabilidad.

**Protocol con Associated Types:**
```swift
protocol DataProvider {
    associatedtype Item
    
    func fetch() async throws -> [Item]
    func save(_ item: Item) async throws
    func delete(_ item: Item) async throws
}

// Implementación concreta
actor CategoryDataProvider: DataProvider {
    typealias Item = Category  // Associated type
    
    let modelContext: ModelContext
    
    func fetch() async throws -> [Category] {
        try modelContext.fetch(FetchDescriptor<Category>())
    }
    
    func save(_ item: Category) async throws {
        modelContext.insert(item)
        try modelContext.save()
    }
    
    func delete(_ item: Category) async throws {
        modelContext.delete(item)
        try modelContext.save()
    }
}

// Generic usando protocol
func syncData<Provider: DataProvider>(
    provider: Provider
) async throws where Provider.Item: Identifiable {
    let items = try await provider.fetch()
    for item in items {
        print("Item: \(item.id)")
    }
}
```

**Protocol Extensions:**
```swift
protocol Fetchable {
    associatedtype FetchResult
    func fetch() async throws -> FetchResult
}

// Agregar funcionalidad a TODOS los que conforman
extension Fetchable {
    // Método default con retry
    func fetchWithRetry(maxAttempts: Int = 3) async throws -> FetchResult {
        var lastError: Error?
        
        for _ in 1...maxAttempts {
            do {
                return try await fetch()
            } catch {
                lastError = error
            }
        }
        
        throw lastError!
    }
    
    // Método con timeout
    func fetchWithTimeout(seconds: Double) async throws -> FetchResult {
        try await withThrowingTaskGroup(of: FetchResult.self) { group in
            group.addTask {
                try await self.fetch()
            }
            
            group.addTask {
                try await Task.sleep(nanoseconds: UInt64(seconds * 1_000_000_000))
                throw TimeoutError()
            }
            
            let result = try await group.next()!
            group.cancelAll()
            return result
        }
    }
}

// Ahora CUALQUIER tipo que conforme a Fetchable tiene estos métodos
actor CategoryDataProvider: Fetchable {
    func fetch() async throws -> [Category] {
        // Implementation
    }
}

// Uso automático:
let provider = CategoryDataProvider()
let categories = try await provider.fetchWithRetry()  // ✅ Gratis!
```

---

#### 🎓 Concepto Avanzado: Generics y Constraints

**¿Por qué importa aquí?**
Los generics permiten código type-safe y reutilizable.

**Generic Functions:**
```swift
// Sin generics (duplicación):
func sumIntegers(_ numbers: [Int]) -> Int {
    numbers.reduce(0, +)
}

func sumDoubles(_ numbers: [Double]) -> Double {
    numbers.reduce(0, +)
}

// Con generics (DRY):
func sum<T: Numeric>(_ numbers: [T]) -> T {
    numbers.reduce(T.zero, +)
}

// Funciona con cualquier tipo Numeric
let intSum = sum([1, 2, 3])       // Int
let doubleSum = sum([1.0, 2.0])   // Double
let decimalSum = sum([Decimal(1), Decimal(2)])  // Decimal
```

**Generic Types:**
```swift
// Cache genérico
actor Cache<Key: Hashable, Value> {
    private var storage: [Key: CacheEntry<Value>] = [:]
    
    struct CacheEntry<V> {
        let value: V
        let expiration: Date
    }
    
    func set(_ key: Key, value: Value, ttl: TimeInterval = 300) {
        storage[key] = CacheEntry(
            value: value,
            expiration: Date().addingTimeInterval(ttl)
        )
    }
    
    func get(_ key: Key) -> Value? {
        guard let entry = storage[key] else { return nil }
        
        if Date() > entry.expiration {
            storage.removeValue(forKey: key)
            return nil
        }
        
        return entry.value
    }
}

// Usar con diferentes tipos:
let categoryCache = Cache<UUID, Category>()
let stringCache = Cache<String, String>()
```

**Multiple Constraints:**
```swift
// Función con múltiples constraints
func findLargest<T>(in array: [T]) -> T? 
    where T: Comparable & Identifiable {
    array.max(by: { $0 < $1 })
}

// Generic con protocol conformance
func serialize<T: Codable & Sendable>(_ value: T) async throws -> Data {
    let encoder = JSONEncoder()
    return try encoder.encode(value)
}
```

**Phantom Types:**
```swift
// Phantom types para type safety en compile-time
struct Money<Currency> {
    let amount: Decimal
}

enum USD {}
enum EUR {}

let dollars = Money<USD>(amount: 100)
let euros = Money<EUR>(amount: 100)

// ❌ Compile error: Cannot add USD and EUR
// let total = dollars.amount + euros.amount

// ✅ Solo puedes sumar misma moneda
extension Money {
    static func + (lhs: Money<Currency>, rhs: Money<Currency>) -> Money<Currency> {
        Money(amount: lhs.amount + rhs.amount)
    }
}

let totalDollars = dollars + dollars  // ✅
// let mixed = dollars + euros  // ❌ Compile error
```

---

#### 🎓 Concepto Avanzado: KeyPath Dynamics

**¿Por qué importa aquí?**
KeyPaths permiten referir a properties de forma type-safe y son la base de SwiftData predicates.

**KeyPath Basics:**
```swift
struct Transaction {
    let id: UUID
    var amount: Decimal
    var date: Date
    var category: Category?
}

// KeyPath syntax
let amountPath: KeyPath<Transaction, Decimal> = \.amount
let datePath: WritableKeyPath<Transaction, Date> = \.date

// Usar KeyPaths:
var transaction = Transaction(id: UUID(), amount: 100, date: Date())
let amount = transaction[keyPath: amountPath]  // 100

transaction[keyPath: datePath] = Date().addingTimeInterval(3600)
```

**KeyPath Functions:**
```swift
// Función genérica con KeyPath
func sort<T, Value: Comparable>(
    _ array: [T],
    by keyPath: KeyPath<T, Value>,
    ascending: Bool = true
) -> [T] {
    array.sorted { lhs, rhs in
        let lhsValue = lhs[keyPath: keyPath]
        let rhsValue = rhs[keyPath: keyPath]
        return ascending ? lhsValue < rhsValue : lhsValue > rhsValue
    }
}

// Usar:
let transactions: [Transaction] = [/* ... */]
let sortedByAmount = sort(transactions, by: \.amount)
let sortedByDate = sort(transactions, by: \.date, ascending: false)
```

**KeyPath Composition:**
```swift
struct Category {
    let name: String
}

struct Transaction {
    var category: Category?
}

// Compose KeyPaths
let categoryPath: KeyPath<Transaction, Category?> = \.category
let namePath: KeyPath<Category, String> = \.name

// Composed KeyPath
let categoryNamePath: KeyPath<Transaction, String?> = \Transaction.category?.name

// Usar:
let transaction = Transaction(category: Category(name: "Food"))
let categoryName = transaction[keyPath: categoryNamePath]  // "Food"
```

**KeyPath en SwiftData:**
```swift
// SwiftData usa KeyPaths para predicates y sorting
let descriptor = FetchDescriptor<Transaction>(
    predicate: #Predicate { transaction in
        transaction.amount > 100  // KeyPath usado internamente
    },
    sortBy: [
        SortDescriptor(\.date, order: .reverse),  // KeyPath explícito
        SortDescriptor(\.amount)
    ]
)
```

**References:**
- WWDC 2023: "What's new in Swift"
- Swift Documentation: "Property Wrappers"

---

### Día 11-15: ViewModels (BudgetCore/ViewModels)

**Orden de implementación**:

**1. BudgetViewModel.swift** - Primero, es el más simple
```swift
import Foundation
import SwiftData
import Observation

@Observable
class BudgetViewModel {
    var categories: [Category] = []
    var budgetEntries: [BudgetEntry] = []
    var selectedYear: Int = Calendar.current.component(.year, from: Date())
    var selectedMonth: Int?
    var isLoading = false
    var errorMessage: String?
    
    private let modelContext: ModelContext
    private let dataService: DataService
    private let calculationService: CalculationService
    
    init(modelContext: ModelContext) {
        self.modelContext = modelContext
        self.dataService = DataService(modelContext: modelContext)
        self.calculationService = CalculationService()
    }
    
    @MainActor
    func fetchData() async {
        isLoading = true
        errorMessage = nil
        
        do {
            categories = try await dataService.fetchCategories()
            budgetEntries = try await dataService.fetchBudgetEntries(year: selectedYear)
            isLoading = false
        } catch {
            errorMessage = error.localizedDescription
            isLoading = false
        }
    }
    
    @MainActor
    func addCategory(_ category: Category) async throws {
        try await dataService.addCategory(category)
        await fetchData()
    }
    
    @MainActor
    func deleteCategory(_ category: Category) async throws {
        try await dataService.deleteCategory(category)
        await fetchData()
    }
    
    func totalIncomeForMonth(_ month: Int) -> Decimal {
        calculationService.totalForMonth(month, year: selectedYear, type: .income, entries: budgetEntries)
    }
    
    func totalExpensesForMonth(_ month: Int) -> Decimal {
        calculationService.totalForMonth(month, year: selectedYear, type: .expenses, entries: budgetEntries)
    }
    
    func totalSavingsForMonth(_ month: Int) -> Decimal {
        calculationService.totalForMonth(month, year: selectedYear, type: .savings, entries: budgetEntries)
    }
    
    func balanceForMonth(_ month: Int) -> Decimal {
        calculationService.balanceForMonth(month, year: selectedYear, entries: budgetEntries)
    }
}
```

**2. TransactionViewModel.swift**
```swift
import Foundation
import SwiftData
import Observation
import Combine

@Observable
class TransactionViewModel {
    var transactions: [Transaction] = []
    var filteredTransactions: [Transaction] = []
    var currentBalance: Decimal = 0
    var isLoading = false
    var errorMessage: String?
    var searchText: String = "" {
        didSet {
            searchSubject.send(searchText)
        }
    }
    
    private let modelContext: ModelContext
    private let dataService: DataService
    private let calculationService: CalculationService
    private let searchSubject = PassthroughSubject<String, Never>()
    private var cancellables = Set<AnyCancellable>()
    
    private var currentPage = 0
    private let pageSize = 50
    private var hasMorePages = true
    
    init(modelContext: ModelContext) {
        self.modelContext = modelContext
        self.dataService = DataService(modelContext: modelContext)
        self.calculationService = CalculationService()
        
        setupSearch()
    }
    
    private func setupSearch() {
        searchSubject
            .debounce(for: .milliseconds(300), scheduler: DispatchQueue.main)
            .sink { [weak self] searchText in
                self?.performSearch(searchText)
            }
            .store(in: &cancellables)
    }
    
    @MainActor
    func fetchTransactions() async {
        isLoading = true
        errorMessage = nil
        
        do {
            transactions = try await dataService.fetchTransactionsPaginated(
                offset: currentPage * pageSize,
                limit: pageSize
            )
            filteredTransactions = transactions
            calculateBalance()
            isLoading = false
        } catch {
            errorMessage = error.localizedDescription
            isLoading = false
        }
    }
    
    @MainActor
    func loadMoreTransactions() async {
        guard hasMorePages && !isLoading else { return }
        
        currentPage += 1
        
        do {
            let newTransactions = try await dataService.fetchTransactionsPaginated(
                offset: currentPage * pageSize,
                limit: pageSize
            )
            
            if newTransactions.isEmpty {
                hasMorePages = false
            } else {
                transactions.append(contentsOf: newTransactions)
                filteredTransactions = transactions
            }
        } catch {
            errorMessage = error.localizedDescription
        }
    }
    
    @MainActor
    func addTransaction(_ transaction: Transaction) async throws {
        try await dataService.addTransaction(transaction)
        await fetchTransactions()
    }
    
    @MainActor
    func deleteTransaction(_ transaction: Transaction) async throws {
        try await dataService.deleteTransaction(transaction)
        await fetchTransactions()
    }
    
    private func calculateBalance() {
        currentBalance = calculationService.calculateRunningBalance(transactions: transactions)
    }
    
    private func performSearch(_ text: String) {
        if text.isEmpty {
            filteredTransactions = transactions
        } else {
            filteredTransactions = transactions.filter { transaction in
                transaction.details.localizedCaseInsensitiveContains(text) ||
                transaction.category?.name.localizedCaseInsensitiveContains(text) == true
            }
        }
    }
    
    func exportToCSV() -> String {
        var csv = "Date,Category,Amount,Type,Details\n"
        
        for transaction in transactions {
            let row = [
                transaction.date.formatted(),
                transaction.category?.name ?? "N/A",
                String(describing: transaction.amount),
                transaction.type.rawValue,
                transaction.details.replacingOccurrences(of: ",", with: ";")
            ].joined(separator: ",")
            csv += row + "\n"
        }
        
        return csv
    }
}
```

**3. DashboardViewModel.swift** - Más complejo, requiere BudgetViewModel y TransactionViewModel
```swift
import Foundation
import SwiftData
import Observation

@Observable
class DashboardViewModel {
    enum Period: Equatable {
        case totalYear
        case quarter(Int)
        case month(Int)
    }
    
    var selectedPeriod: Period = .totalYear
    var selectedYear: Int = Calendar.current.component(.year, from: Date())
    var isLoading = false
    
    private let modelContext: ModelContext
    private let dataService: DataService
    private let calculationService: CalculationService
    
    private var budgetEntries: [BudgetEntry] = []
    private var transactions: [Transaction] = []
    
    init(modelContext: ModelContext) {
        self.modelContext = modelContext
        self.dataService = DataService(modelContext: modelContext)
        self.calculationService = CalculationService()
    }
    
    @MainActor
    func fetchData() async {
        isLoading = true
        
        do {
            budgetEntries = try await dataService.fetchBudgetEntries(year: selectedYear)
            transactions = try await dataService.fetchTransactions()
            isLoading = false
        } catch {
            isLoading = false
        }
    }
    
    // Chart data preparation
    func monthlyIncomeVsExpensesData() -> [(month: String, income: Decimal, expenses: Decimal)] {
        (1...12).map { month in
            let income = calculationService.totalForMonth(month, year: selectedYear, type: .income, entries: budgetEntries)
            let expenses = calculationService.totalForMonth(month, year: selectedYear, type: .expenses, entries: budgetEntries)
            let monthName = Constants.monthAbbreviations[month - 1]
            return (monthName, income, expenses)
        }
    }
    
    func expenseBreakdownData() -> [(category: String, amount: Decimal)] {
        let expenseCategories = Set(budgetEntries.compactMap { $0.category }.filter { $0.type == .expenses })
        
        return expenseCategories.map { category in
            let total = budgetEntries
                .filter { $0.category?.id == category.id }
                .reduce(Decimal.zero) { $0 + $1.actualAmount }
            return (category.name, total)
        }.sorted { $0.amount > $1.amount }
    }
}
```

**Testing incremental para cada ViewModel**:
```swift
func testBudgetViewModel() async {
    let viewModel = BudgetViewModel(modelContext: testContext)
    await viewModel.fetchData()
    XCTAssertFalse(viewModel.isLoading)
}
```

---

#### 🎓 Concepto Avanzado: @Observable Deep Dive

**¿Por qué importa aquí?**
@Observable (iOS 17+) reemplaza ObservableObject y simplifica state management.

**Comparación @Observable vs ObservableObject:**
```swift
// ❌ ANTIGUO: ObservableObject (iOS 13-16)
class OldViewModel: ObservableObject {
    @Published var count = 0  // Necesitas @Published
    @Published var name = ""   // Para cada property
    
    func increment() {
        count += 1  // Publica automáticamente
    }
}

// En la view necesitas @ObservedObject o @StateObject
struct OldView: View {
    @StateObject var viewModel = OldViewModel()  // Boilerplate
    
    var body: some View {
        Text("\(viewModel.count)")
    }
}

// ✅ NUEVO: @Observable (iOS 17+)
@Observable
class ViewModel {
    var count = 0  // Sin @Published!
    var name = ""  // Todas las properties son observables
    
    func increment() {
        count += 1  // Automáticamente notifica cambios
    }
}

// En la view NO necesitas property wrappers
struct NewView: View {
    let viewModel = ViewModel()  // Así de simple!
    
    var body: some View {
        Text("\(viewModel.count)")  // Auto-updates
    }
}
```

**@Observable Macro Expansion:**
```swift
// LO QUE ESCRIBES:
@Observable
class ViewModel {
    var count = 0
    var name = ""
}

// LO QUE EL COMPILADOR GENERA (simplificado):
@_Observable
class ViewModel {
    @ObservationTracked private var _count = 0
    @ObservationTracked private var _name = ""
    
    var count: Int {
        get {
            access(keyPath: \.count)
            return _count
        }
        set {
            withMutation(keyPath: \.count) {
                _count = newValue
            }
        }
    }
    
    var name: String {
        get {
            access(keyPath: \.name)
            return _name
        }
        set {
            withMutation(keyPath: \.name) {
                _name = newValue
            }
        }
    }
    
    private func access<T>(keyPath: KeyPath<ViewModel, T>) {
        // Tracking system registra qué views acceden qué properties
        ObservationTracking.registerAccess(self, keyPath: keyPath)
    }
    
    private func withMutation<T>(keyPath: KeyPath<ViewModel, T>, _ mutation: () -> Void) {
        // Notifica cambios solo a views que acceden esta property
        ObservationTracking.willSet(self, keyPath: keyPath)
        mutation()
        ObservationTracking.didSet(self, keyPath: keyPath)
    }
}
```

**Fine-Grained Observation:**
```swift
@Observable
class ViewModel {
    var count = 0
    var name = ""
    var isLoading = false
}

struct SmartView: View {
    let viewModel: ViewModel
    
    var body: some View {
        VStack {
            // Esta view SOLO se actualiza cuando count cambia
            Text("\(viewModel.count)")
            
            // Esta view SOLO se actualiza cuando name cambia
            Text(viewModel.name)
        }
        // ✅ SwiftUI tracking granular: solo re-render lo necesario
    }
}

// Con ObservableObject:
// - Cualquier @Published change → toda view se actualiza
// Con @Observable:
// - Solo se actualiza lo que accede la property específica
```

**@ObservationIgnored:**
```swift
@Observable
class ViewModel {
    var count = 0  // Observable
    
    @ObservationIgnored
    private var cache: [String: Any] = [:]  // NO observable
    
    @ObservationIgnored
    private let dataService = DataService()  // NO observable
}

// Usa @ObservationIgnored para:
// 1. Properties privadas que no afectan UI
// 2. Caches internos
// 3. Services/Dependencies
// 4. Properties que cambiarían muy frecuentemente
```

---

#### 🎓 Concepto Avanzado: @MainActor Deep Dive

**¿Por qué importa aquí?**
@MainActor garantiza que el código se ejecuta en el main thread, esencial para updates de UI.

**@MainActor Class:**
```swift
// TODA la clase y métodos en main thread
@MainActor
class ViewModel {
    var data: [Item] = []
    
    func updateData() {
        // ✅ Automáticamente en main thread
        data.append(Item())
    }
    
    func fetchData() async {
        // ✅ También en main thread
        let result = await apiService.fetch()
        data = result  // Safe UI update
    }
}
```

**@MainActor Methods:**
```swift
@Observable
class ViewModel {
    var data: [Item] = []
    
    // Solo este método en main thread
    @MainActor
    func updateUI() {
        data.append(Item())
    }
    
    // Este puede ejecutar en cualquier thread
    func processData() async {
        let processed = await heavyComputation()
        
        // Necesitas explícitamente saltar a main thread
        await MainActor.run {
            data = processed
        }
    }
}
```

**MainActor.run vs @MainActor:**
```swift
@Observable
class ViewModel {
    var data: [Item] = []
    
    func fetchData() async {
        // Background work
        let result = await backgroundService.fetch()
        
        // Opción 1: MainActor.run (closure)
        await MainActor.run {
            self.data = result
        }
        
        // Opción 2: @MainActor function
        await updateUI(with: result)
    }
    
    @MainActor
    func updateUI(with items: [Item]) {
        data = items
    }
}

// Cuándo usar cada uno:
// - @MainActor function: Si se reutiliza en varios lugares
// - MainActor.run: Para updates únicos inline
```

**nonisolated:**
```swift
@MainActor
class ViewModel {
    var data: [Item] = []  // Main thread
    
    // Este método NO requiere main thread
    nonisolated func computeHash() -> String {
        // ❌ No puede acceder a 'data' (main actor isolated)
        // return data.description
        
        // ✅ Solo puede usar datos nonisolated
        return UUID().uuidString
    }
    
    // Útil para:
    // - Helpers que no necesitan UI
    // - Computaciones puras
    // - Getters de constants
}
```

---

#### 🎓 Concepto Avanzado: Combine Integration

**¿Por qué importa aquí?**
Aunque @Observable es nuevo, Combine sigue siendo útil para debouncing, throttling y transformations.

**Debouncing Search:**
```swift
import Combine

@Observable
class SearchViewModel {
    var searchText = "" {
        didSet {
            searchSubject.send(searchText)
        }
    }
    var results: [Item] = []
    
    private let searchSubject = PassthroughSubject<String, Never>()
    private var cancellables = Set<AnyCancellable>()
    
    init() {
        // Debounce: espera 300ms después del último cambio
        searchSubject
            .debounce(for: .milliseconds(300), scheduler: DispatchQueue.main)
            .removeDuplicates()
            .sink { [weak self] searchText in
                Task {
                    await self?.performSearch(searchText)
                }
            }
            .store(in: &cancellables)
    }
    
    @MainActor
    func performSearch(_ text: String) async {
        results = await searchService.search(text)
    }
}
```

**Throttling Updates:**
```swift
@Observable
class LocationViewModel {
    var currentLocation: CLLocation?
    
    private let locationSubject = PassthroughSubject<CLLocation, Never>()
    private var cancellables = Set<AnyCancellable>()
    
    init() {
        // Throttle: máximo un update cada 1 segundo
        locationSubject
            .throttle(for: .seconds(1), scheduler: DispatchQueue.main, latest: true)
            .sink { [weak self] location in
                self?.currentLocation = location
            }
            .store(in: &cancellables)
    }
    
    func updateLocation(_ location: CLLocation) {
        locationSubject.send(location)
    }
}
```

**Combining Publishers:**
```swift
@Observable
class DashboardViewModel {
    var income: Decimal = 0
    var expenses: Decimal = 0
    var balance: Decimal = 0
    
    private let incomeSubject = CurrentValueSubject<Decimal, Never>(0)
    private let expensesSubject = CurrentValueSubject<Decimal, Never>(0)
    private var cancellables = Set<AnyCancellable>()
    
    init() {
        // Combinar dos publishers
        Publishers.CombineLatest(incomeSubject, expensesSubject)
            .map { income, expenses in
                income - expenses
            }
            .sink { [weak self] balance in
                self?.balance = balance
            }
            .store(in: &cancellables)
    }
    
    func updateIncome(_ value: Decimal) {
        income = value
        incomeSubject.send(value)
    }
    
    func updateExpenses(_ value: Decimal) {
        expenses = value
        expensesSubject.send(value)
    }
}
```

---

#### 🎓 Concepto Avanzado: Memory Management en ViewModels

**¿Por qué importa aquí?**
Retain cycles en ViewModels pueden causar memory leaks.

**Retain Cycles Comunes:**
```swift
// ❌ LEAK: ViewModel retiene closure, closure retiene ViewModel
@Observable
class LeakyViewModel {
    var data: [Item] = []
    var onUpdate: (() -> Void)?
    
    func setup() {
        onUpdate = {
            self.data.append(Item())  // Strong reference a self
        }
        // ViewModel → onUpdate → self → ViewModel (CYCLE)
    }
}

// ✅ FIX: [weak self]
@Observable
class SafeViewModel {
    var data: [Item] = []
    var onUpdate: (() -> Void)?
    
    func setup() {
        onUpdate = { [weak self] in
            self?.data.append(Item())
        }
    }
}
```

**Delegates:**
```swift
protocol ViewModelDelegate: AnyObject {
    func didUpdate()
}

@Observable
class ViewModel {
    // ✅ weak para evitar retain cycle
    weak var delegate: ViewModelDelegate?
    
    func update() {
        delegate?.didUpdate()
    }
}
```

**Task Lifecycle:**
```swift
@Observable
class ViewModel {
    var data: [Item] = []
    private var loadTask: Task<Void, Never>?
    
    func loadData() {
        // Cancelar task anterior
        loadTask?.cancel()
        
        loadTask = Task { [weak self] in
            guard let self = self else { return }
            
            do {
                let result = try await self.fetchData()
                
                // Check cancellation
                try Task.checkCancellation()
                
                await MainActor.run {
                    self.data = result
                }
            } catch {
                // Handle error
            }
        }
    }
    
    func cancel() {
        loadTask?.cancel()
        loadTask = nil
    }
    
    deinit {
        loadTask?.cancel()
    }
}
```

**Detached Tasks:**
```swift
@Observable
class ViewModel {
    func startBackgroundWork() {
        // ❌ Task hereda actor context
        Task {
            // Ejecuta en mismo actor que ViewModel
            await slowWork()
        }
        
        // ✅ Task.detached no hereda contexto
        Task.detached { [weak self] in
            // Ejecuta en background thread
            await self?.slowWork()
        }
    }
}
```

---

#### 🎓 Concepto Avanzado: State Machines

**¿Por qué importa aquí?**
State machines simplifican flujos complejos y previenen estados inválidos.

**Simple State Machine:**
```swift
@Observable
class LoadingViewModel {
    enum State {
        case idle
        case loading
        case loaded([Item])
        case error(Error)
    }
    
    var state: State = .idle
    
    func load() async {
        state = .loading
        
        do {
            let items = try await fetchItems()
            state = .loaded(items)
        } catch {
            state = .error(error)
        }
    }
    
    func retry() async {
        await load()
    }
}

// Usar en View:
struct LoadingView: View {
    let viewModel: LoadingViewModel
    
    var body: some View {
        switch viewModel.state {
        case .idle:
            Button("Load") {
                Task { await viewModel.load() }
            }
        case .loading:
            ProgressView()
        case .loaded(let items):
            List(items) { item in
                Text(item.name)
            }
        case .error(let error):
            VStack {
                Text("Error: \(error.localizedDescription)")
                Button("Retry") {
                    Task { await viewModel.retry() }
                }
            }
        }
    }
}
```

**Advanced State Machine:**
```swift
@Observable
class TransactionViewModel {
    enum State: Equatable {
        case idle
        case creating
        case editing(Transaction)
        case saving
        case deleting
        case success
        case error(String)
        
        static func == (lhs: State, rhs: State) -> Bool {
            switch (lhs, rhs) {
            case (.idle, .idle),
                 (.creating, .creating),
                 (.saving, .saving),
                 (.deleting, .deleting),
                 (.success, .success):
                return true
            case (.editing(let lhs), .editing(let rhs)):
                return lhs.id == rhs.id
            case (.error(let lhs), .error(let rhs)):
                return lhs == rhs
            default:
                return false
            }
        }
    }
    
    var state: State = .idle
    
    // Transiciones válidas
    func canTransition(to newState: State) -> Bool {
        switch (state, newState) {
        case (.idle, .creating),
             (.idle, .editing),
             (.creating, .saving),
             (.editing, .saving),
             (.saving, .success),
             (.saving, .error),
             (.success, .idle),
             (.error, .idle):
            return true
        default:
            return false
        }
    }
    
    func transition(to newState: State) {
        guard canTransition(to: newState) else {
            assertionFailure("Invalid state transition from \(state) to \(newState)")
            return
        }
        state = newState
    }
}
```

**References:**
- WWDC 2023: "Discover Observation in SwiftUI"
- WWDC 2022: "Meet Swift Async Algorithms"

---

### Día 16-20: Views iOS (BudgetApp-iOS/Views)

**Orden de implementación**: Simple → Complejo

**1. ContentView.swift** - Entry point
```swift
import SwiftUI
import SwiftData

struct ContentView: View {
    @Environment(\.modelContext) private var modelContext
    @State private var selectedTab = Tab.budget
    
    enum Tab {
        case budget, tracking, dashboard, settings
    }
    
    var body: some View {
        TabView(selection: $selectedTab) {
            BudgetPlanningView(modelContext: modelContext)
                .tabItem {
                    Label("nav.budget".localized, systemImage: "chart.bar.fill")
                }
                .tag(Tab.budget)
            
            TrackingListView(modelContext: modelContext)
                .tabItem {
                    Label("nav.tracking".localized, systemImage: "list.bullet")
                }
                .tag(Tab.tracking)
            
            DashboardView(modelContext: modelContext)
                .tabItem {
                    Label("nav.dashboard".localized, systemImage: "chart.pie.fill")
                }
                .tag(Tab.dashboard)
            
            SettingsView()
                .tabItem {
                    Label("nav.settings".localized, systemImage: "gearshape.fill")
                }
                .tag(Tab.settings)
        }
        .tint(.blue)
    }
}
```

**2. Views/Budget/BudgetPlanningView.swift**
```swift
// Ver código completo en sección "Views Principales"
// Agregar glassmorphism según sección "Design Guidelines"
```

**3. Views/Tracking/TrackingListView.swift**
```swift
// Ver código completo en sección "Views Principales"
// Implementar lazy loading con viewModel.loadMoreTransactions()
```

**4. Views/Dashboard/DashboardView.swift**
```swift
// Ver código completo en sección "Views Principales"
// Implementar charts según sección "Swift Charts Implementation"
```

### Verificación de Progreso

Al final de cada día, verificar:
- [ ] Código compila sin errores
- [ ] Tests unitarios pasan
- [ ] App corre en simulador
- [ ] Memoria < 100MB en Instruments
- [ ] No hay warnings en Xcode

### Comandos Útiles para Verificación

```bash
# Compilar sin abrir Xcode
xcodebuild -project BudgetApp.xcodeproj -scheme BudgetApp -destination 'platform=iOS Simulator,name=iPhone 15 Pro' build

# Correr tests
xcodebuild test -project BudgetApp.xcodeproj -scheme BudgetApp -destination 'platform=iOS Simulator,name=iPhone 15 Pro'

# Verificar localización
find . -name "Localizable.strings" -exec plutil -lint {} \;

# Analizar tamaño del app
xcodebuild archive -project BudgetApp.xcodeproj -scheme BudgetApp -archivePath ./build/BudgetApp.xcarchive
```

---

## Archivos Clave a Crear

### BudgetCore Framework

**Models**:
- `Category.swift`
- `BudgetEntry.swift`
- `Transaction.swift`
- `Settings.swift`
- `ModelContainer+Shared.swift`

**Services**:
- `DataService.swift`
- `CloudSyncService.swift`
- `CalculationService.swift`

**ViewModels**:
- `BudgetViewModel.swift`
- `TransactionViewModel.swift`
- `DashboardViewModel.swift`

**Utilities**:
- `Constants.swift`
- `Extensions/Date+Extensions.swift`
- `Extensions/Decimal+Extensions.swift`
- `Extensions/String+Localization.swift`
- `Formatters/CurrencyFormatter.swift`

**Localization**:
- `LanguageManager.swift`

### BudgetApp-iOS

**Views/Budget**:
- `BudgetPlanningView.swift`
- `MonthlyGridView.swift`
- `CategoryRowView.swift`
- `AddCategoryView.swift`

**Views/Tracking**:
- `TrackingListView.swift`
- `TransactionFormView.swift`
- `TransactionDetailView.swift`
- `TransactionRowView.swift`

**Views/Dashboard**:
- `DashboardView.swift`
- `MetricsCardsView.swift`
- `MonthlyComparisonChart.swift`
- `ExpenseBreakdownChart.swift`
- `SavingsProgressChart.swift`
- `AnnualComparisonChart.swift`

**Views/Settings**:
- `SettingsView.swift`
- `CategoryManagementView.swift`

### BudgetApp-Mac

**Views/Budget**:
- `BudgetPlanningView.swift`
- `SpreadsheetGridView.swift`
- `SidebarView.swift`

**Views/Tracking**:
- `TrackingMasterDetailView.swift`
- `TransactionEditorView.swift`

**Views/Dashboard**:
- `DashboardView.swift`
- `ChartsGridView.swift`

**Localization**:
- `en.lproj/Localizable.strings`
- `es.lproj/Localizable.strings`

---

## Localización e Internacionalización (i18n)

La aplicación soportará múltiples idiomas, comenzando con **Inglés** y **Español** como idiomas principales.

### Configuración de Localización en Xcode

#### 1. Agregar Idiomas al Proyecto

1. Seleccionar el proyecto en Project Navigator
2. En **Project** (no Target) → **Info** tab
3. Sección **Localizations**:
   - Por defecto viene **English - Development Language**
   - Click **+** → Agregar **Spanish (es)**
4. En el diálogo que aparece, seleccionar archivos a localizar:
   - [x] LaunchScreen.storyboard (si existe)
   - [x] InfoPlist.strings
5. Click **Finish**

#### 2. Crear Localizable.strings

**Para cada target (iOS y Mac)**:

1. **File** → **New** → **File**
2. Seleccionar **Strings File**
3. Nombrar: `Localizable.strings`
4. Guardar en la carpeta del target correspondiente
5. En File Inspector (⌥⌘1):
   - Click **Localize...**
   - Seleccionar **English**
   - Click **Localize**
6. Ahora aparecerá checkbox para idiomas:
   - [x] English
   - [x] Spanish

### Implementación en SwiftUI

#### Extension para String Localizable

```swift
// BudgetCore/Utilities/Extensions/String+Localization.swift
import Foundation

extension String {
    var localized: String {
        NSLocalizedString(self, comment: "")
    }
    
    func localized(_ arguments: CVarArg...) -> String {
        String(format: NSLocalizedString(self, comment: ""), arguments: arguments)
    }
}
```

#### Uso en Views

```swift
// Ejemplo: BudgetPlanningView.swift
struct BudgetPlanningView: View {
    var body: some View {
        NavigationStack {
            VStack {
                Text("budget.title".localized)
                    .font(.largeTitle)
                
                Text("budget.total_income".localized)
                    .font(.headline)
            }
            .navigationTitle("nav.budget".localized)
        }
    }
}
```

### Strings Clave a Localizar

#### en.lproj/Localizable.strings (selección)

```swift
// Navigation
"nav.budget" = "Budget";
"nav.tracking" = "Tracking";
"nav.dashboard" = "Dashboard";
"nav.settings" = "Settings";

// Actions
"action.add" = "Add";
"action.save" = "Save";
"action.delete" = "Delete";
"action.cancel" = "Cancel";

// Budget Planning
"budget.title" = "Budget Planning";
"budget.total_income" = "Total Income";
"budget.total_expenses" = "Total Expenses";
"budget.total_savings" = "Total Savings";

// Categories
"category.income" = "Income";
"category.expenses" = "Expenses";
"category.savings" = "Savings";

// Months
"month.jan" = "Jan";
"month.feb" = "Feb";
"month.mar" = "Mar";
// ... (todos los meses)
```

#### es.lproj/Localizable.strings (selección)

```swift
// Navigation
"nav.budget" = "Presupuesto";
"nav.tracking" = "Seguimiento";
"nav.dashboard" = "Panel";
"nav.settings" = "Ajustes";

// Actions
"action.add" = "Agregar";
"action.save" = "Guardar";
"action.delete" = "Eliminar";
"action.cancel" = "Cancelar";

// Budget Planning
"budget.title" = "Planificación de Presupuesto";
"budget.total_income" = "Ingresos Totales";
"budget.total_expenses" = "Gastos Totales";
"budget.total_savings" = "Ahorros Totales";

// Categories
"category.income" = "Ingresos";
"category.expenses" = "Gastos";
"category.savings" = "Ahorros";

// Months
"month.jan" = "Ene";
"month.feb" = "Feb";
"month.mar" = "Mar";
// ... (todos los meses)
```

### Formateo de Números y Fechas

#### Currency Formatter

```swift
// BudgetCore/Utilities/Formatters/CurrencyFormatter.swift
extension Decimal {
    func formatted(locale: Locale = .current, currency: String = "USD") -> String {
        let formatter = NumberFormatter()
        formatter.numberStyle = .currency
        formatter.locale = locale
        formatter.currencyCode = currency
        return formatter.string(from: self as NSDecimalNumber) ?? "$0.00"
    }
}
```

#### Date Formatter

```swift
extension Date {
    func formatted(style: DateFormatter.Style = .medium) -> String {
        let formatter = DateFormatter()
        formatter.dateStyle = style
        formatter.locale = Locale.current
        return formatter.string(from: self)
    }
}
```

### Settings para Cambiar Idioma

```swift
// BudgetCore/Services/LanguageManager.swift
enum AppLanguage: String, CaseIterable {
    case english = "en"
    case spanish = "es"
    
    var displayName: String {
        switch self {
        case .english: return "English"
        case .spanish: return "Español"
        }
    }
}

@Observable
class LanguageManager {
    static let shared = LanguageManager()
    var currentLanguage: AppLanguage = .english
    
    func setLanguage(_ language: AppLanguage) {
        currentLanguage = language
        UserDefaults.standard.set(language.rawValue, forKey: "app_language")
    }
}
```

### Localización en App Store Connect

#### Metadata en Inglés
- **Name**: Budget Planner
- **Subtitle**: Personal finance made simple
- **Keywords**: budget,finance,money,expense,income,savings,tracking,planner

#### Metadata en Español
- **Name**: Planificador de Presupuesto
- **Subtitle**: Finanzas personales simplificadas
- **Keywords**: presupuesto,finanzas,dinero,gastos,ingresos,ahorros,seguimiento,planificador

**Nota**: Crear screenshots separados para cada idioma mostrando la interfaz traducida.

### Testing de Localización

```swift
// BudgetAppUITests/LocalizationUITests.swift
func testEnglishLocalization() {
    app.launchArguments = ["-AppleLanguages", "(en)"]
    app.launch()
    XCTAssertTrue(app.navigationBars["Budget Planning"].exists)
}

func testSpanishLocalization() {
    app.launchArguments = ["-AppleLanguages", "(es)"]
    app.launch()
    XCTAssertTrue(app.navigationBars["Planificación de Presupuesto"].exists)
}
```

### Checklist de Localización

**Setup**:
- [ ] Configurar idiomas en Xcode (English, Spanish)
- [ ] Crear Localizable.strings para cada idioma
- [ ] Crear String+Localization extension

**Development**:
- [ ] Usar `.localized` en todos los textos de UI
- [ ] Usar formatters para números y fechas
- [ ] Localizar nombres de categorías por defecto

**Testing**:
- [ ] Probar app en inglés
- [ ] Probar app en español
- [ ] Verificar formateo de moneda
- [ ] Verificar formateo de fechas

**App Store**:
- [ ] Metadata en inglés
- [ ] Metadata en español
- [ ] Screenshots en inglés (mínimo 3)
- [ ] Screenshots en español (mínimo 3)

**Documentación completa de strings**: Ver archivo completo de Localizable.strings en el repositorio con 100+ strings localizadas para ambos idiomas.

---

## Testing

### Unit Tests
```swift
@testable import BudgetCore
import XCTest

class BudgetViewModelTests: XCTestCase {
    var viewModel: BudgetViewModel!
    var mockContext: ModelContext!
    
    override func setUp() {
        super.setUp()
        // Setup mock context
        viewModel = BudgetViewModel(modelContext: mockContext)
    }
    
    func testAddCategory() async throws {
        let category = Category(name: "Test", type: .income, colorHex: "#000000")
        try await viewModel.addCategory(category)
        
        XCTAssertEqual(viewModel.categories.count, 1)
        XCTAssertEqual(viewModel.categories.first?.name, "Test")
    }
}
```

### UI Tests
```swift
import XCTest

class BudgetAppUITests: XCTestCase {
    var app: XCUIApplication!
    
    override func setUp() {
        super.setUp()
        app = XCUIApplication()
        app.launch()
    }
    
    func testAddTransaction() {
        app.buttons["Add Transaction"].tap()
        
        let amountField = app.textFields["Amount"]
        amountField.tap()
        amountField.typeText("100")
        
        app.buttons["Save"].tap()
        
        XCTAssertTrue(app.staticTexts["$100.00"].exists)
    }
}
```

---

## Guía de Diseño: Apple Human Interface Guidelines & Liquid Glass

### Liquid Glass / Glassmorphism en SwiftUI

#### ¿Qué es Liquid Glass?

El efecto "Liquid Glass" (glassmorphism) es un estilo de diseño moderno caracterizado por:
- **Transparencias y blur effects** (efectos de desenfoque)
- **Vibrancy** (vibración de colores del fondo)
- **Bordes sutiles** con gradientes
- **Sombras suaves** (soft shadows)
- **Materials** nativos de iOS/macOS

Apple implementa esto nativamente a través de **Materials** en SwiftUI.

#### Tipos de Materials Disponibles

```swift
// iOS/iPadOS/macOS Materials
.ultraThinMaterial      // Más transparente
.thinMaterial          // Transparencia moderada
.regularMaterial       // Balance estándar
.thickMaterial         // Menos transparente
.ultraThickMaterial    // Mínima transparencia

// Específicos por contexto
.bar                   // Para navigation/tab bars
.sidebar               // Para sidebars en macOS
```

#### Aplicación en la App de Presupuesto

**1. Cards con Glass Effect**

```swift
// MetricsCardView.swift
struct MetricsCardView: View {
    let title: String
    let value: String
    let icon: String
    let color: Color
    
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack {
                Image(systemName: icon)
                    .font(.title2)
                    .foregroundStyle(color)
                Spacer()
            }
            
            Text(title)
                .font(.subheadline)
                .foregroundStyle(.secondary)
            
            Text(value)
                .font(.title)
                .fontWeight(.bold)
                .foregroundStyle(.primary)
        }
        .padding()
        .frame(maxWidth: .infinity)
        .background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 16))
        .overlay(
            RoundedRectangle(cornerRadius: 16)
                .strokeBorder(.white.opacity(0.2), lineWidth: 1)
        )
        .shadow(color: .black.opacity(0.1), radius: 10, x: 0, y: 4)
    }
}
```

**2. Chart Containers con Glass**

```swift
// ChartContainerView.swift
struct ChartContainerView<Content: View>: View {
    let title: String
    let content: Content
    
    init(title: String, @ViewBuilder content: () -> Content) {
        self.title = title
        self.content = content()
    }
    
    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            Text(title)
                .font(.headline)
                .foregroundStyle(.primary)
            
            content
        }
        .padding()
        .frame(maxWidth: .infinity)
        .background(.thinMaterial, in: RoundedRectangle(cornerRadius: 20))
        .overlay(
            RoundedRectangle(cornerRadius: 20)
                .strokeBorder(
                    LinearGradient(
                        colors: [.white.opacity(0.3), .white.opacity(0.1)],
                        startPoint: .topLeading,
                        endPoint: .bottomTrailing
                    ),
                    lineWidth: 1.5
                )
        )
        .shadow(color: .black.opacity(0.08), radius: 15, x: 0, y: 5)
    }
}
```

### Cumplimiento de Apple Human Interface Guidelines

#### 1. Layout y Spacing

**Safe Areas**
```swift
// Siempre respetar safe areas
VStack {
    content
}
.padding(.horizontal) // Mínimo 16pt de padding
```

**Spacing Estándar**
- **Extra Small**: 4pt
- **Small**: 8pt
- **Medium**: 12pt
- **Regular**: 16pt (recomendado para padding general)
- **Large**: 20pt
- **Extra Large**: 24pt

```swift
// Constants.swift
enum Spacing {
    static let xs: CGFloat = 4
    static let sm: CGFloat = 8
    static let md: CGFloat = 12
    static let regular: CGFloat = 16
    static let lg: CGFloat = 20
    static let xl: CGFloat = 24
}
```

#### 2. Typography

**System Fonts**
```swift
// Usar siempre San Francisco (sistema)
.font(.largeTitle)    // 34pt - Títulos principales
.font(.title)         // 28pt - Títulos de sección
.font(.title2)        // 22pt - Subtítulos
.font(.title3)        // 20pt - Tertiary titles
.font(.headline)      // 17pt bold - Headlines
.font(.body)          // 17pt - Body text
.font(.callout)       // 16pt - Callouts
.font(.subheadline)   // 15pt - Secondary text
.font(.footnote)      // 13pt - Footnotes
.font(.caption)       // 12pt - Captions
.font(.caption2)      // 11pt - Smallest text
```

**Dynamic Type Support**
```swift
// Permitir que el texto escale con las preferencias del usuario
Text("Budget Planning")
    .font(.title)
    .dynamicTypeSize(...DynamicTypeSize.xxxLarge) // Limitar si es necesario
```

#### 3. Color System

**Semantic Colors**
```swift
// Usar colores semánticos que se adaptan a dark/light mode
.foregroundStyle(.primary)      // Texto principal
.foregroundStyle(.secondary)    // Texto secundario
.foregroundStyle(.tertiary)     // Texto terciario

.background(.background)        // Background principal
.background(.secondaryBackground)
.background(.tertiaryBackground)

// Colores de acento
.foregroundStyle(.tint)         // Color de acento de la app
```

**Colores Personalizados Adaptativos**
```swift
// En Assets.xcassets, crear Color Sets con variantes Light/Dark

// Constants.swift
extension Color {
    static let incomeGreen = Color("IncomeColor")    // #93c47d
    static let expensesRed = Color("ExpensesColor")  // #ea9999
    static let savingsBlue = Color("SavingsColor")   // #6fa8dc
}
```

#### 4. Iconografía

**SF Symbols**
```swift
// Usar SF Symbols para consistencia
Image(systemName: "dollarsign.circle.fill")
    .symbolRenderingMode(.multicolor)
    .font(.title)

// Variantes
Image(systemName: "chart.bar.fill")
    .symbolVariant(.fill)
    .symbolEffect(.bounce, value: isAnimating)
```

**Tamaños Recomendados**
- **Small**: 13-16pt
- **Regular**: 17-20pt
- **Large**: 22-28pt
- **Extra Large**: 34pt+

#### 5. Buttons y Controles

**Button Styles**
```swift
// Primary action
Button("Add Transaction") {
    // action
}
.buttonStyle(.borderedProminent)
.controlSize(.large)

// Secondary action
Button("Cancel") {
    // action
}
.buttonStyle(.bordered)

// Destructive action
Button("Delete", role: .destructive) {
    // action
}
.buttonStyle(.bordered)
```

**Minimum Touch Targets**
```swift
// Mínimo 44x44 puntos para elementos táctiles
Button("Action") {
    // action
}
.frame(minWidth: 44, minHeight: 44)
```

#### 6. Accesibilidad (Accessibility)

**VoiceOver Support**

```swift
// Labels descriptivos
Image(systemName: "plus")
    .accessibilityLabel("Add transaction")

// Hints para acciones
Button("Save") {
    save()
}
.accessibilityHint("Saves the transaction to your budget")

// Agrupar elementos relacionados
VStack {
    Text("Total Income")
    Text("$5,000")
}
.accessibilityElement(children: .combine)
.accessibilityLabel("Total Income: $5,000")
```

**Dynamic Type**

```swift
// Permitir escalado de texto
Text("Budget Planning")
    .font(.title)
    .lineLimit(nil)
    .minimumScaleFactor(0.8)
```

**Reduce Motion**

```swift
@Environment(\.accessibilityReduceMotion) var reduceMotion

var animation: Animation {
    reduceMotion ? .none : .spring()
}
```

**Reduce Transparency**

```swift
@Environment(\.accessibilityReduceTransparency) var reduceTransparency

var body: some View {
    VStack {
        content
    }
    .background(
        reduceTransparency 
            ? Color(.systemBackground)  // Solid color para mejor visibilidad
            : .ultraThinMaterial         // Glass effect normal
    )
}

// Aplicar a todas las cards y containers glass
struct AdaptiveCard: View {
    @Environment(\.accessibilityReduceTransparency) var reduceTransparency
    let content: AnyView
    
    var body: some View {
        content
            .padding()
            .background(
                Group {
                    if reduceTransparency {
                        RoundedRectangle(cornerRadius: 16)
                            .fill(Color(.secondarySystemBackground))
                    } else {
                        RoundedRectangle(cornerRadius: 16)
                            .fill(.ultraThinMaterial)
                    }
                }
            )
    }
}
```

**Differentiate Without Color**

```swift
@Environment(\.accessibilityDifferentiateWithoutColor) var differentiateWithoutColor

// Para indicadores de estado
var statusIndicator: some View {
    HStack {
        Circle()
            .fill(status == .positive ? .green : .red)
            .frame(width: 12, height: 12)
        
        if differentiateWithoutColor {
            // Agregar iconos además del color
            Image(systemName: status == .positive ? "checkmark.circle" : "exclamationmark.triangle")
                .foregroundStyle(status == .positive ? .green : .red)
        }
        
        Text(status.label)
    }
}

// Para gráficos
Chart {
    ForEach(data) { item in
        BarMark(
            x: .value("Month", item.month),
            y: .value("Amount", item.amount)
        )
        .foregroundStyle(by: .value("Type", item.type))
        .annotation(position: .top) {
            if differentiateWithoutColor {
                // Agregar labels además del color
                Text(item.type)
                    .font(.caption2)
            }
        }
    }
}
```

**Increase Contrast**

```swift
@Environment(\.colorSchemeContrast) var contrast

var foregroundColor: Color {
    switch contrast {
    case .standard:
        return .secondary
    case .increased:
        return .primary  // Mayor contraste
    @unknown default:
        return .secondary
    }
}

// Aplicar a textos secundarios
Text("Subtitle")
    .foregroundStyle(foregroundColor)

// Borders con mayor contraste
var borderColor: Color {
    contrast == .increased 
        ? Color.primary.opacity(0.3) 
        : Color.primary.opacity(0.1)
}
```

**Keyboard Navigation (macOS)**

```swift
// Hacer toda la UI navegable con teclado
struct BudgetPlanningView: View {
    @FocusState private var focusedField: Field?
    
    enum Field: Hashable {
        case search
        case amount(UUID)
        case category(UUID)
    }
    
    var body: some View {
        VStack {
            TextField("Search", text: $searchText)
                .focused($focusedField, equals: .search)
            
            List(categories) { category in
                CategoryRow(category: category)
                    .focused($focusedField, equals: .category(category.id))
                    .onKeyPress(.return) {
                        selectCategory(category)
                        return .handled
                    }
                    .onKeyPress(.delete) {
                        deleteCategory(category)
                        return .handled
                    }
            }
        }
        // Tab para navegar entre campos
        .onKeyPress(.tab) {
            moveToNextField()
            return .handled
        }
        // Cmd+N para nueva categoría
        .onKeyPress("n", modifiers: .command) {
            addNewCategory()
            return .handled
        }
    }
    
    private func moveToNextField() {
        // Implementar navegación entre campos
    }
}

// Shortcuts globales para macOS
.commands {
    CommandGroup(replacing: .newItem) {
        Button("New Transaction") {
            addTransaction()
        }
        .keyboardShortcut("n", modifiers: .command)
    }
    
    CommandGroup(after: .newItem) {
        Button("New Category") {
            addCategory()
        }
        .keyboardShortcut("n", modifiers: [.command, .shift])
        
        Divider()
        
        Button("Export Data") {
            exportData()
        }
        .keyboardShortcut("e", modifiers: .command)
    }
    
    CommandMenu("Budget") {
        Button("Refresh Data") {
            refreshData()
        }
        .keyboardShortcut("r", modifiers: .command)
        
        Button("Sync Now") {
            syncNow()
        }
        .keyboardShortcut("s", modifiers: [.command, .shift])
    }
}
```

**Accessibility Checklist Completo**

- [ ] VoiceOver labels en todos los elementos interactivos
- [ ] VoiceOver hints para acciones no obvias
- [ ] Grupos lógicos con .accessibilityElement(children: .combine)
- [ ] Dynamic Type soportado (hasta xxxLarge)
- [ ] Reduce Motion: animaciones opcionales
- [ ] Reduce Transparency: versiones sólidas de glass effects
- [ ] Differentiate Without Color: iconos además de colores
- [ ] Increase Contrast: colores más fuertes cuando se requiere
- [ ] Minimum touch targets: 44x44pt iOS, 28x28pt macOS
- [ ] Keyboard navigation: toda la UI navegable (macOS)
- [ ] Keyboard shortcuts: atajos documentados (macOS)
- [ ] Focus management: orden lógico de navegación
- [ ] Screen reader testing: probar con VoiceOver activado
- [ ] Color contrast ratio: mínimo 4.5:1 para texto

#### 7. Platform-Specific Considerations

**iOS/iPadOS**

```swift
// Tab Bar (iPhone)
TabView {
    BudgetView()
        .tabItem {
            Label("Budget", systemImage: "chart.bar")
        }
    
    TrackingView()
        .tabItem {
            Label("Tracking", systemImage: "list.bullet")
        }
    
    DashboardView()
        .tabItem {
            Label("Dashboard", systemImage: "chart.pie")
        }
}
.tint(.blue) // Acento del tab bar

// Split View (iPad)
NavigationSplitView(columnVisibility: $columnVisibility) {
    SidebarView()
        .navigationSplitViewColumnWidth(min: 200, ideal: 250, max: 300)
} detail: {
    DetailView()
}
```

**macOS**

```swift
// Toolbar
.toolbar {
    ToolbarItemGroup(placement: .automatic) {
        Button("Add", systemImage: "plus") {
            addCategory()
        }
        
        Button("Export", systemImage: "square.and.arrow.up") {
            exportData()
        }
    }
}

// Menu Bar
.commands {
    CommandGroup(after: .newItem) {
        Button("Add Transaction") {
            addTransaction()
        }
        .keyboardShortcut("t", modifiers: [.command])
    }
}
```

#### 8. Testing Checklist

**Pre-Release Checklist**

- [ ] Funciona correctamente en iPhone (todos los tamaños)
- [ ] Funciona correctamente en iPad (portrait/landscape)
- [ ] Funciona correctamente en macOS
- [ ] Dark mode funciona en todas las pantallas
- [ ] Dynamic Type funciona correctamente
- [ ] VoiceOver es navegable
- [ ] No hay elementos de UI menores a 44x44pt
- [ ] Todos los SF Symbols tienen fallbacks
- [ ] Todas las imágenes tienen @2x y @3x
- [ ] App funciona offline
- [ ] CloudKit sync funciona correctamente
- [ ] Manejo de errores es apropiado
- [ ] Transiciones son suaves (no choppy)
- [ ] Memory leaks testeados con Instruments
- [ ] Crash logs revisados en Xcode Organizer

---

## Swift Charts Avanzado

### Introducción a Swift Charts

Swift Charts es el framework nativo de Apple para crear gráficos en SwiftUI (iOS 16+). Es declarativo, accesible automáticamente, y se integra perfectamente con SwiftUI.

**¿Por qué Swift Charts vs bibliotecas de terceros?**
- ✅ Nativo (no dependencies externas)
- ✅ Accesibilidad automática (VoiceOver)
- ✅ Adapta a Dark Mode automáticamente
- ✅ Performance optimizado
- ✅ API declarativa consistente con SwiftUI

### Chart Types y Marks

#### 1. BarMark - Gráficos de Barras

```swift
import Charts

struct MonthlyIncomeChart: View {
    let data: [(month: String, amount: Decimal)]
    
    var body: some View {
        Chart {
            ForEach(data, id: \.month) { item in
                BarMark(
                    x: .value("Month", item.month),
                    y: .value("Amount", item.amount)
                )
                .foregroundStyle(.green.gradient)
                .annotation(position: .top) {
                    Text(item.amount.formatted())
                        .font(.caption2)
                }
            }
        }
        .chartXAxis {
            AxisMarks(position: .bottom) { value in
                AxisGridLine()
                AxisTick()
                AxisValueLabel {
                    if let month = value.as(String.self) {
                        Text(month)
                            .font(.caption)
                    }
                }
            }
        }
        .frame(height: 300)
    }
}
```

**Barras Agrupadas:**
```swift
struct ComparisonChart: View {
    struct DataPoint: Identifiable {
        let id = UUID()
        let month: String
        let income: Decimal
        let expenses: Decimal
    }
    
    let data: [DataPoint]
    
    var body: some View {
        Chart {
            ForEach(data) { point in
                // Primera serie
                BarMark(
                    x: .value("Month", point.month),
                    y: .value("Amount", point.income)
                )
                .foregroundStyle(.green)
                .position(by: .value("Type", "Income"))
                
                // Segunda serie
                BarMark(
                    x: .value("Month", point.month),
                    y: .value("Amount", point.expenses)
                )
                .foregroundStyle(.red)
                .position(by: .value("Type", "Expenses"))
            }
        }
        .chartForegroundStyleScale([
            "Income": .green,
            "Expenses": .red
        ])
    }
}
```

#### 2. LineMark - Gráficos de Línea

```swift
struct SavingsProgressChart: View {
    struct DataPoint: Identifiable {
        let id = UUID()
        let date: Date
        let amount: Decimal
    }
    
    let data: [DataPoint]
    
    var body: some View {
        Chart {
            ForEach(data) { point in
                LineMark(
                    x: .value("Date", point.date),
                    y: .value("Savings", point.amount)
                )
                .foregroundStyle(.blue.gradient)
                .lineStyle(StrokeStyle(lineWidth: 3, lineCap: .round))
                .interpolationMethod(.catmullRom)  // Smooth line
                
                // Puntos sobre la línea
                PointMark(
                    x: .value("Date", point.date),
                    y: .value("Savings", point.amount)
                )
                .foregroundStyle(.blue)
            }
        }
        .chartXScale(domain: .automatic)
        .chartYScale(domain: .automatic(includesZero: true))
    }
}
```

**Interpolation Methods:**
- `.linear` - Líneas rectas entre puntos
- `.stepStart` / `.stepEnd` - Escalones
- `.catmullRom` - Curva suave
- `.monotone` - Suave pero monotónica

#### 3. AreaMark - Gráficos de Área

```swift
struct NetWorthChart: View {
    let data: [(date: Date, value: Decimal)]
    
    var body: some View {
        Chart {
            ForEach(data, id: \.date) { point in
                AreaMark(
                    x: .value("Date", point.date),
                    y: .value("Net Worth", point.value)
                )
                .foregroundStyle(
                    .linearGradient(
                        colors: [.blue.opacity(0.7), .blue.opacity(0.3)],
                        startPoint: .top,
                        endPoint: .bottom
                    )
                )
                .interpolationMethod(.catmullRom)
                
                // Línea encima del área
                LineMark(
                    x: .value("Date", point.date),
                    y: .value("Net Worth", point.value)
                )
                .foregroundStyle(.blue)
                .lineStyle(StrokeStyle(lineWidth: 2))
            }
        }
    }
}
```

#### 4. PointMark - Scatter Plot

```swift
struct ExpenseScatterChart: View {
    struct Expense: Identifiable {
        let id = UUID()
        let amount: Decimal
        let date: Date
        let category: String
    }
    
    let expenses: [Expense]
    
    var body: some View {
        Chart(expenses) { expense in
            PointMark(
                x: .value("Date", expense.date),
                y: .value("Amount", expense.amount)
            )
            .foregroundStyle(by: .value("Category", expense.category))
            .symbolSize(100)  // Tamaño del punto
        }
    }
}
```

#### 5. RectangleMark - Heatmaps

```swift
struct BudgetHeatmapChart: View {
    struct Cell: Identifiable {
        let id = UUID()
        let month: String
        let category: String
        let amount: Decimal
    }
    
    let data: [Cell]
    
    var body: some View {
        Chart(data) { cell in
            RectangleMark(
                x: .value("Month", cell.month),
                y: .value("Category", cell.category)
            )
            .foregroundStyle(by: .value("Amount", cell.amount))
        }
        .chartForegroundStyleScale(range: .gradient(
            colors: [.white, .blue]
        ))
    }
}
```

#### 6. RuleMark - Líneas de Referencia

```swift
struct BudgetWithGoalChart: View {
    let expenses: [(month: String, amount: Decimal)]
    let budgetGoal: Decimal = 2000
    
    var body: some View {
        Chart {
            ForEach(expenses, id: \.month) { point in
                BarMark(
                    x: .value("Month", point.month),
                    y: .value("Expenses", point.amount)
                )
                .foregroundStyle(point.amount > budgetGoal ? .red : .green)
            }
            
            // Línea de meta
            RuleMark(y: .value("Budget Goal", budgetGoal))
                .foregroundStyle(.orange)
                .lineStyle(StrokeStyle(lineWidth: 2, dash: [5, 3]))
                .annotation(position: .trailing) {
                    Text("Goal")
                        .font(.caption)
                        .foregroundColor(.orange)
                }
        }
    }
}
```

### Chart Composition

#### Combinar Múltiples Chart Types

```swift
struct MultiLayerChart: View {
    let data: [(month: String, income: Decimal, expenses: Decimal, savings: Decimal)]
    
    var body: some View {
        Chart {
            ForEach(data, id: \.month) { point in
                // Layer 1: Área para ingresos
                AreaMark(
                    x: .value("Month", point.month),
                    y: .value("Income", point.income)
                )
                .foregroundStyle(.green.opacity(0.3))
                
                // Layer 2: Barras para gastos
                BarMark(
                    x: .value("Month", point.month),
                    y: .value("Expenses", point.expenses)
                )
                .foregroundStyle(.red.opacity(0.7))
                
                // Layer 3: Línea para ahorros
                LineMark(
                    x: .value("Month", point.month),
                    y: .value("Savings", point.savings)
                )
                .foregroundStyle(.blue)
                .lineStyle(StrokeStyle(lineWidth: 3))
                .symbol(Circle())
            }
        }
        .chartLegend(position: .bottom)
    }
}
```

### Interaction y ChartProxy

```swift
struct InteractiveChart: View {
    let data: [(date: Date, amount: Decimal)]
    @State private var selectedDate: Date?
    
    var body: some View {
        VStack {
            Chart {
                ForEach(data, id: \.date) { point in
                    LineMark(
                        x: .value("Date", point.date),
                        y: .value("Amount", point.amount)
                    )
                    .foregroundStyle(.blue)
                    
                    // Highlight selected point
                    if let selectedDate = selectedDate,
                       Calendar.current.isDate(point.date, inSameDayAs: selectedDate) {
                        PointMark(
                            x: .value("Date", point.date),
                            y: .value("Amount", point.amount)
                        )
                        .foregroundStyle(.red)
                        .symbolSize(200)
                    }
                }
                
                // RuleMark en selección
                if let selectedDate = selectedDate {
                    RuleMark(x: .value("Selected", selectedDate))
                        .foregroundStyle(.gray.opacity(0.5))
                }
            }
            .chartAngleSelection(value: $selectedDate)
            
            if let selectedDate = selectedDate,
               let point = data.first(where: { Calendar.current.isDate($0.date, inSameDayAs: selectedDate) }) {
                VStack {
                    Text("Selected: \(selectedDate.formatted(date: .abbreviated, time: .omitted))")
                    Text("Amount: \(point.amount.formatted())")
                }
                .padding()
                .background(.ultraThinMaterial)
                .cornerRadius(8)
            }
        }
    }
}
```

### Custom Scales y Axes

```swift
struct CustomScaleChart: View {
    let data: [(category: String, amount: Decimal)]
    
    var body: some View {
        Chart {
            ForEach(data, id: \.category) { point in
                BarMark(
                    x: .value("Category", point.category),
                    y: .value("Amount", point.amount)
                )
            }
        }
        // Custom Y Scale (logarítmica)
        .chartYScale(domain: 1...10000, type: .log)
        
        // Custom X Axis
        .chartXAxis {
            AxisMarks { value in
                AxisGridLine()
                AxisValueLabel(anchor: .top) {
                    if let category = value.as(String.self) {
                        Text(category)
                            .rotationEffect(.degrees(-45))
                            .frame(width: 50, alignment: .trailing)
                    }
                }
            }
        }
        
        // Custom Y Axis con formatter
        .chartYAxis {
            AxisMarks(position: .leading) { value in
                AxisGridLine()
                AxisTick()
                AxisValueLabel {
                    if let amount = value.as(Decimal.self) {
                        Text(amount.formatted(.currency(code: "USD")))
                    }
                }
            }
        }
    }
}
```

### Accessibility en Charts

```swift
struct AccessibleChart: View {
    let data: [(month: String, amount: Decimal)]
    
    var body: some View {
        Chart {
            ForEach(data, id: \.month) { point in
                BarMark(
                    x: .value("Month", point.month),
                    y: .value("Amount", point.amount)
                )
                // Accessibility label por cada bar
                .accessibilityLabel("\(point.month): \(point.amount.formatted())")
                .accessibilityValue("$\(point.amount)")
            }
        }
        // Accessibility para todo el chart
        .accessibilityLabel("Monthly expenses chart")
        .accessibilityHint("Shows expenses for each month of the year")
        // Audio graph (iOS 15+)
        .accessibilityChartDescriptor(descriptor)
    }
    
    var descriptor: AXChartDescriptor {
        let min = data.map(\.amount).min() ?? 0
        let max = data.map(\.amount).max() ?? 100
        
        let xAxis = AXCategoricalDataAxisDescriptor(
            title: "Month",
            categoryOrder: data.map(\.month)
        )
        
        let yAxis = AXNumericDataAxisDescriptor(
            title: "Amount",
            range: Double(min)...Double(max),
            gridlinePositions: []
        ) { value in
            "\(value) dollars"
        }
        
        let series = AXDataSeriesDescriptor(
            name: "Expenses",
            isContinuous: false,
            dataPoints: data.map { point in
                .init(x: point.month, y: Double(point.amount))
            }
        )
        
        return AXChartDescriptor(
            title: "Monthly Expenses",
            summary: "Bar chart showing expenses across months",
            xAxis: xAxis,
            yAxis: yAxis,
            series: [series]
        )
    }
}
```

### Performance con Large Datasets

```swift
struct OptimizedChart: View {
    let data: [(date: Date, amount: Decimal)]  // 1000+ points
    
    var body: some View {
        Chart {
            ForEach(data, id: \.date) { point in
                LineMark(
                    x: .value("Date", point.date),
                    y: .value("Amount", point.amount)
                )
            }
        }
        // Optimizaciones:
        .chartXScale(domain: .automatic)
        .chartYScale(domain: .automatic)
        // Disable expensive features si no necesitas
        .chartLegend(.hidden)
        // Simplify interpolation
        .interpolationMethod(.linear)  // Más rápido que .catmullRom
    }
}

// Para datasets MUY grandes (10,000+ points):
// 1. Downsample data antes de graficar
// 2. Usa paginación temporal (grafica solo ventana visible)
// 3. Considera usar Canvas para rendering custom
```

**References:**
- WWDC 2022: "Hello Swift Charts"
- WWDC 2023: "Explore pie charts and interactivity in Swift Charts"

---

## Widgets y App Extensions

### WidgetKit Architecture

**Widget Basics:**
```swift
import WidgetKit
import SwiftUI

// 1. Timeline Entry
struct BudgetEntry: TimelineEntry {
    let date: Date
    let balance: Decimal
    let monthlyExpenses: Decimal
}

// 2. Timeline Provider
struct BudgetProvider: TimelineProvider {
    // Placeholder (mientras carga)
    func placeholder(in context: Context) -> BudgetEntry {
        BudgetEntry(date: Date(), balance: 0, monthlyExpenses: 0)
    }
    
    // Snapshot (para galería)
    func getSnapshot(in context: Context, completion: @escaping (BudgetEntry) -> Void) {
        let entry = BudgetEntry(
            date: Date(),
            balance: 1500,
            monthlyExpenses: 2300
        )
        completion(entry)
    }
    
    // Timeline (datos reales)
    func getTimeline(in context: Context, completion: @escaping (Timeline<BudgetEntry>) -> Void) {
        Task {
            // Fetch data
            let balance = await fetchBalance()
            let expenses = await fetchExpenses()
            
            // Create entries
            var entries: [BudgetEntry] = []
            let currentDate = Date()
            
            // Entry cada hora durante 5 horas
            for hourOffset in 0..<5 {
                let entryDate = Calendar.current.date(byAdding: .hour, value: hourOffset, to: currentDate)!
                entries.append(BudgetEntry(
                    date: entryDate,
                    balance: balance,
                    monthlyExpenses: expenses
                ))
            }
            
            // Timeline con refresh policy
            let timeline = Timeline(
                entries: entries,
                policy: .atEnd  // Refresh cuando termine última entry
            )
            completion(timeline)
        }
    }
}

// 3. Widget View
struct BudgetWidgetView: View {
    let entry: BudgetEntry
    @Environment(\.widgetFamily) var family
    
    var body: some View {
        switch family {
        case .systemSmall:
            SmallWidgetView(entry: entry)
        case .systemMedium:
            MediumWidgetView(entry: entry)
        case .systemLarge:
            LargeWidgetView(entry: entry)
        default:
            EmptyView()
        }
    }
}

struct SmallWidgetView: View {
    let entry: BudgetEntry
    
    var body: some View {
        VStack(alignment: .leading) {
            Text("Balance")
                .font(.caption)
                .foregroundColor(.secondary)
            Text(entry.balance.formatted(.currency(code: "USD")))
                .font(.title2)
                .bold()
            Spacer()
            Text("Spent: \(entry.monthlyExpenses.formatted())")
                .font(.caption2)
        }
        .padding()
        .containerBackground(.ultraThinMaterial, for: .widget)
    }
}

// 4. Widget Configuration
@main
struct BudgetWidget: Widget {
    let kind = "BudgetWidget"
    
    var body: some WidgetConfiguration {
        StaticConfiguration(
            kind: kind,
            provider: BudgetProvider()
        ) { entry in
            BudgetWidgetView(entry: entry)
        }
        .configurationDisplayName("Budget Overview")
        .description("See your current balance and monthly expenses.")
        .supportedFamilies([.systemSmall, .systemMedium, .systemLarge])
    }
}
```

### Intent-Based Widgets (Configurables)

```swift
import AppIntents

// 1. Definir Intent
struct SelectCategoryIntent: WidgetConfigurationIntent {
    static var title: LocalizedStringResource = "Select Category"
    static var description = IntentDescription("Choose which category to display")
    
    @Parameter(title: "Category")
    var category: CategoryOption
}

enum CategoryOption: String, AppEnum {
    case income = "Income"
    case expenses = "Expenses"
    case savings = "Savings"
    
    static var typeDisplayRepresentation = TypeDisplayRepresentation(name: "Category")
    static var caseDisplayRepresentations: [CategoryOption: DisplayRepresentation] = [
        .income: "Income",
        .expenses: "Expenses",
        .savings: "Savings"
    ]
}

// 2. Intent Provider
struct ConfigurableProvider: IntentTimelineProvider {
    func placeholder(in context: Context) -> BudgetEntry {
        BudgetEntry(date: Date(), balance: 0, monthlyExpenses: 0)
    }
    
    func getSnapshot(for configuration: SelectCategoryIntent, in context: Context, completion: @escaping (BudgetEntry) -> Void) {
        // ...
    }
    
    func getTimeline(for configuration: SelectCategoryIntent, in context: Context, completion: @escaping (Timeline<BudgetEntry>) -> Void) {
        // Usar configuration.category para filtrar data
        Task {
            let data = await fetchData(for: configuration.category)
            // ...
        }
    }
}

// 3. Widget con Intent
@main
struct ConfigurableWidget: Widget {
    var body: some WidgetConfiguration {
        IntentConfiguration(
            kind: "ConfigurableWidget",
            intent: SelectCategoryIntent.self,
            provider: ConfigurableProvider()
        ) { entry in
            BudgetWidgetView(entry: entry)
        }
        .configurationDisplayName("Category Budget")
        .description("View budget for a specific category")
    }
}
```

### Live Activities

```swift
import ActivityKit

// 1. Definir Activity Attributes
struct BudgetActivityAttributes: ActivityAttributes {
    public struct ContentState: Codable, Hashable {
        var currentSpending: Decimal
        var budget: Decimal
        var lastUpdated: Date
    }
    
    let categoryName: String
}

// 2. Iniciar Live Activity
func startBudgetTracking(category: String, budget: Decimal) async {
    let attributes = BudgetActivityAttributes(categoryName: category)
    let initialState = BudgetActivityAttributes.ContentState(
        currentSpending: 0,
        budget: budget,
        lastUpdated: Date()
    )
    
    do {
        let activity = try Activity.request(
            attributes: attributes,
            contentState: initialState,
            pushType: nil
        )
        print("Started activity: \(activity.id)")
    } catch {
        print("Error starting activity: \(error)")
    }
}

// 3. Actualizar Live Activity
func updateSpending(amount: Decimal) async {
    for activity in Activity<BudgetActivityAttributes>.activities {
        let updatedState = BudgetActivityAttributes.ContentState(
            currentSpending: activity.contentState.currentSpending + amount,
            budget: activity.contentState.budget,
            lastUpdated: Date()
        )
        
        await activity.update(using: updatedState)
    }
}

// 4. Live Activity View
struct BudgetLiveActivity: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: BudgetActivityAttributes.self) { context in
            // Lock Screen view
            HStack {
                VStack(alignment: .leading) {
                    Text(context.attributes.categoryName)
                        .font(.headline)
                    Text("\(context.state.currentSpending.formatted()) / \(context.state.budget.formatted())")
                        .font(.caption)
                }
                
                Spacer()
                
                ProgressView(value: Double(context.state.currentSpending), total: Double(context.state.budget))
                    .progressViewStyle(.circular)
            }
            .padding()
            
        } dynamicIsland: { context in
            DynamicIsland {
                // Expanded view
                DynamicIslandExpandedRegion(.leading) {
                    Text(context.attributes.categoryName)
                }
                DynamicIslandExpandedRegion(.trailing) {
                    Text("\(context.state.currentSpending.formatted())")
                }
                DynamicIslandExpandedRegion(.bottom) {
                    ProgressView(value: Double(context.state.currentSpending), total: Double(context.state.budget))
                }
            } compactLeading: {
                Text("💰")
            } compactTrailing: {
                Text("\(Int((context.state.currentSpending / context.state.budget) * 100))%")
            } minimal: {
                Text("💰")
            }
        }
    }
}
```

### Lock Screen Widgets (iOS 16+)

```swift
@main
struct LockScreenWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(
            kind: "LockScreenWidget",
            provider: BudgetProvider()
        ) { entry in
            // Simple views solo para Lock Screen
            VStack(alignment: .leading) {
                Text(entry.balance.formatted(.currency(code: "USD")))
                    .font(.system(.body, design: .rounded))
            }
            .containerBackground(.fill.tertiary, for: .widget)
        }
        .configurationDisplayName("Balance")
        .description("Current balance")
        // SOLO lock screen families
        .supportedFamilies([
            .accessoryCircular,
            .accessoryRectangular,
            .accessoryInline
        ])
    }
}
```

### Deep Linking desde Widgets

```swift
struct BudgetWidgetView: View {
    let entry: BudgetEntry
    
    var body: some View {
        VStack {
            Text("Balance: \(entry.balance.formatted())")
            
            Link(destination: URL(string: "budgetapp://transactions")!) {
                Text("View Transactions")
            }
        }
        // O usar widgetURL para toda la widget
        .widgetURL(URL(string: "budgetapp://dashboard"))
    }
}

// Manejar en la app:
@main
struct BudgetApp: App {
    var body: some Scene {
        WindowGroup {
            ContentView()
                .onOpenURL { url in
                    handleDeepLink(url)
                }
        }
    }
}
```

**References:**
- WWDC 2022: "Go further with Widgets"
- WWDC 2023: "Bring widgets to life"

---

## Testing Avanzado

### Unit Testing con async/await

```swift
import XCTest
@testable import BudgetCore

final class ViewModelTests: XCTestCase {
    var viewModel: BudgetViewModel!
    var mockDataService: MockDataService!
    
    override func setUp() async throws {
        mockDataService = MockDataService()
        viewModel = BudgetViewModel(dataService: mockDataService)
    }
    
    // Test async functions
    func testFetchCategories() async throws {
        // Given
        let expectedCategories = [
            Category(name: "Income", type: .income),
            Category(name: "Expenses", type: .expenses)
        ]
        mockDataService.categoriesResult = expectedCategories
        
        // When
        await viewModel.fetchData()
        
        // Then
        XCTAssertEqual(viewModel.categories.count, 2)
        XCTAssertEqual(viewModel.categories[0].name, "Income")
        XCTAssertFalse(viewModel.isLoading)
    }
    
    // Test error handling
    func testFetchCategoriesError() async throws {
        // Given
        mockDataService.shouldFail = true
        
        // When
        await viewModel.fetchData()
        
        // Then
        XCTAssertNotNil(viewModel.errorMessage)
        XCTAssertTrue(viewModel.categories.isEmpty)
    }
    
    // Test @MainActor
    @MainActor
    func testMainActorIsolation() async {
        await viewModel.updateData()
        XCTAssertFalse(viewModel.isLoading)
    }
}

// Mock DataService
actor MockDataService: DataServiceProtocol {
    var categoriesResult: [Category] = []
    var shouldFail = false
    
    func fetchCategories() async throws -> [Category] {
        if shouldFail {
            throw TestError.mockError
        }
        return categoriesResult
    }
}

enum TestError: Error {
    case mockError
}
```

### SwiftData Testing

```swift
final class SwiftDataTests: XCTestCase {
    var modelContainer: ModelContainer!
    var modelContext: ModelContext!
    
    override func setUp() throws {
        // In-memory container para tests
        let schema = Schema([Category.self, Transaction.self])
        let configuration = ModelConfiguration(isStoredInMemoryOnly: true)
        modelContainer = try ModelContainer(for: schema, configurations: configuration)
        modelContext = ModelContext(modelContainer)
    }
    
    override func tearDown() {
        modelContainer = nil
        modelContext = nil
    }
    
    func testCreateCategory() throws {
        // Given
        let category = Category(name: "Test", type: .income)
        
        // When
        modelContext.insert(category)
        try modelContext.save()
        
        // Then
        let descriptor = FetchDescriptor<Category>()
        let categories = try modelContext.fetch(descriptor)
        XCTAssertEqual(categories.count, 1)
        XCTAssertEqual(categories.first?.name, "Test")
    }
    
    func testRelationships() throws {
        // Given
        let category = Category(name: "Food", type: .expenses)
        modelContext.insert(category)
        
        let transaction = Transaction(amount: 50, date: Date())
        transaction.category = category
        modelContext.insert(transaction)
        
        try modelContext.save()
        
        // When
        let descriptor = FetchDescriptor<Category>(
            predicate: #Predicate { $0.name == "Food" }
        )
        let fetchedCategory = try modelContext.fetch(descriptor).first
        
        // Then
        XCTAssertEqual(fetchedCategory?.transactions.count, 1)
        XCTAssertEqual(fetchedCategory?.transactions.first?.amount, 50)
    }
}
```

### UI Testing con XCUITest

```swift
import XCTest

final class BudgetAppUITests: XCTestCase {
    var app: XCUIApplication!
    
    override func setUp() {
        continueAfterFailure = false
        app = XCUIApplication()
        app.launchArguments = ["UI-Testing"]
        app.launch()
    }
    
    func testAddTransaction() {
        // Navigate to transactions
        app.tabBars.buttons["Transactions"].tap()
        
        // Tap add button
        app.navigationBars.buttons["Add"].tap()
        
        // Fill form
        let amountField = app.textFields["Amount"]
        amountField.tap()
        amountField.typeText("100.00")
        
        let categoryPicker = app.buttons["Category"]
        categoryPicker.tap()
        app.buttons["Food"].tap()
        
        let notesField = app.textViews["Notes"]
        notesField.tap()
        notesField.typeText("Groceries")
        
        // Save
        app.navigationBars.buttons["Save"].tap()
        
        // Verify
        XCTAssertTrue(app.staticTexts["$100.00"].exists)
        XCTAssertTrue(app.staticTexts["Groceries"].exists)
    }
    
    func testSearchTransactions() {
        app.tabBars.buttons["Transactions"].tap()
        
        let searchField = app.searchFields["Search"]
        searchField.tap()
        searchField.typeText("Food")
        
        // Wait for results
        let predicate = NSPredicate(format: "count > 0")
        let query = app.cells.matching(identifier: "TransactionCell")
        expectation(for: predicate, evaluatedWith: query)
        
        waitForExpectations(timeout: 5)
        
        // Verify only food transactions shown
        XCTAssertTrue(query.element(boundBy: 0).staticTexts["Food"].exists)
    }
}
```

### Snapshot Testing

```swift
import XCTest
import SnapshotTesting
@testable import BudgetApp

final class SnapshotTests: XCTestCase {
    func testBudgetCardLight() {
        let card = BudgetCard(
            title: "Monthly Budget",
            amount: 2500,
            spent: 1200
        )
        
        let vc = UIHostingController(rootView: card)
        vc.view.frame = CGRect(x: 0, y: 0, width: 375, height: 200)
        
        assertSnapshot(matching: vc, as: .image)
    }
    
    func testBudgetCardDark() {
        let card = BudgetCard(
            title: "Monthly Budget",
            amount: 2500,
            spent: 1200
        )
        .preferredColorScheme(.dark)
        
        let vc = UIHostingController(rootView: card)
        vc.view.frame = CGRect(x: 0, y: 0, width: 375, height: 200)
        
        assertSnapshot(matching: vc, as: .image)
    }
    
    func testBudgetCardDifferentSizes() {
        let card = BudgetCard(
            title: "Monthly Budget",
            amount: 2500,
            spent: 1200
        )
        
        // iPhone sizes
        for size in ["iPhone SE", "iPhone 15", "iPhone 15 Pro Max"] {
            let vc = UIHostingController(rootView: card)
            assertSnapshot(matching: vc, as: .image(on: ViewImageConfig(size: size)))
        }
    }
}
```

### Performance Testing

```swift
final class PerformanceTests: XCTestCase {
    func testFetchPerformance() {
        let dataService = DataService(modelContext: testContext)
        
        measure {
            let _ = try! dataService.fetchTransactionsPaginated(offset: 0, limit: 1000)
        }
        // Xcode reporta: avg: 0.015 sec, baseline: 0.012 sec
    }
    
    func testCalculationPerformance() {
        let service = CalculationService()
        let entries = generateTestEntries(count: 10000)
        
        let metrics: [XCTMetric] = [
            XCTCPUMetric(),
            XCTMemoryMetric(),
            XCTClockMetric()
        ]
        
        let options = XCTMeasureOptions()
        options.iterationCount = 10
        
        measure(metrics: metrics, options: options) {
            _ = service.totalForYear(2024, type: .income, entries: entries)
        }
    }
}
```

**References:**
- WWDC 2023: "Write testable code"
- WWDC 2021: "Meet async/await in Swift"

---

## Accessibility Deep Dive (Continuación)

Los conceptos básicos ya se cubrieron en "Conceptos Fundamentales". Aquí profundizamos en implementación específica para la app de presupuesto.

### VoiceOver Optimization para Budget App

```swift
struct TransactionRow: View {
    let transaction: Transaction
    
    var body: some View {
        HStack {
            Image(systemName: transaction.category?.icon ?? "dollarsign")
                .accessibilityHidden(true)  // Icon is decorative
            
            VStack(alignment: .leading) {
                Text(transaction.category?.name ?? "Uncategorized")
                Text(transaction.date.formatted())
                    .font(.caption)
                    .foregroundColor(.secondary)
            }
            
            Spacer()
            
            Text(transaction.amount.formatted(.currency(code: "USD")))
                .foregroundColor(transaction.type == .expense ? .red : .green)
        }
        // Combinar todo en un label accesible
        .accessibilityElement(children: .combine)
        .accessibilityLabel(accessibilityDescription)
        .accessibilityHint("Double tap to view details")
        .accessibilityAddTraits(.isButton)
    }
    
    var accessibilityDescription: String {
        let type = transaction.type == .expense ? "Expense" : "Income"
        let category = transaction.category?.name ?? "Uncategorized"
        let date = transaction.date.formatted(date: .abbreviated, time: .omitted)
        let amount = transaction.amount.formatted(.currency(code: "USD"))
        
        return "\(type), \(category), \(date), \(amount)"
    }
}
```

### Dynamic Type Implementation

```swift
struct BudgetCard: View {
    let title: String
    let amount: Decimal
    
    @Environment(\.dynamicTypeSize) private var dynamicTypeSize
    
    var body: some View {
        VStack(alignment: .leading, spacing: adaptiveSpacing) {
            Text(title)
                .font(.headline)
            
            Text(amount.formatted(.currency(code: "USD")))
                .font(adaptiveFont)
                .bold()
        }
        .padding(adaptivePadding)
    }
    
    var adaptiveFont: Font {
        switch dynamicTypeSize {
        case .xSmall, .small:
            return .title2
        case .medium, .large, .xLarge:
            return .title
        case .xxLarge, .xxxLarge:
            return .largeTitle
        default:
            return .title
        }
    }
    
    var adaptiveSpacing: CGFloat {
        dynamicTypeSize >= .xxLarge ? 12 : 8
    }
    
    var adaptivePadding: CGFloat {
        dynamicTypeSize >= .xxLarge ? 20 : 16
    }
}
```

### Color Contrast y Colorblind Support

```swift
struct AccessibleColors {
    // High contrast colors
    static let incomeGreen = Color(light: Color(red: 0, green: 0.6, blue: 0),
                                   dark: Color(red: 0.3, green: 0.9, blue: 0.3))
    
    static let expenseRed = Color(light: Color(red: 0.8, green: 0, blue: 0),
                                  dark: Color(red: 1, green: 0.3, blue: 0.3))
    
    // Helper
    static func adaptiveColor(light: Color, dark: Color) -> Color {
        Color(light: light, dark: dark)
    }
}

extension Color {
    init(light: Color, dark: Color) {
        self.init(UIColor { traitCollection in
            traitCollection.userInterfaceStyle == .dark ?
                UIColor(dark) : UIColor(light)
        })
    }
}

// Uso:
Text("Expense")
    .foregroundColor(AccessibleColors.expenseRed)
```

**References:**
- Human Interface Guidelines: Accessibility
- WWDC 2023: "Build accessible apps with SwiftUI and UIKit"

---

## Memory & Performance Profiling (Continuación)

Los fundamentos ya se cubrieron en "Conceptos Fundamentales". Aquí casos específicos para debugging de la app.

### Detectar Memory Leaks Comunes

```swift
// Use Instruments → Leaks para detectar estos patterns:

// ❌ LEAK 1: ViewModel retiene view
class LeakyViewModel {
    var onUpdate: ((String) -> Void)?  // Closure retiene algo
}

struct LeakyView: View {
    let viewModel: LeakyViewModel
    
    var body: some View {
        Text("Hello")
            .onAppear {
                viewModel.onUpdate = { [self] message in
                    // self captura strong reference a view
                    print(message)
                }
            }
    }
}

// ✅ FIX: [weak self] siempre
viewModel.onUpdate = { [weak self] message in
    self?.handleUpdate(message)
}
```

### App Launch Time Optimization

```bash
# 1. Medir launch time
# Instruments → App Launch
# Target: < 400ms para launch frío

# 2. Identifica bottlenecks:
# - SwiftData initialization
# - Image loading
# - View hierarchy construcción
```

```swift
// Optimización: Lazy initialization
@Observable
class AppViewModel {
    // ❌ Eager: Carga todo en init
    init() {
        categories = fetchCategories()  // Bloquea launch
        transactions = fetchTransactions()
    }
    
    // ✅ Lazy: Carga cuando se necesita
    var categories: [Category] {
        get async {
            if _categories == nil {
                _categories = await fetchCategories()
            }
            return _categories!
        }
    }
    private var _categories: [Category]?
}
```

**References:**
- WWDC 2023: "Profile and optimize your SwiftUI app"
- WWDC 2021: "Detect and diagnose memory issues"

---

## Guía de Deployment a App Store

Esta sección cubre el proceso completo de publicación de BudgetApp en la App Store (iOS/iPadOS) y Mac App Store.

### Prerrequisitos

**Apple Developer Program**

- [ ] Cuenta de Apple Developer activa ($99 USD/año)
- [ ] Acceso a [App Store Connect](https://appstoreconnect.apple.com)
- [ ] Acceso a [Apple Developer Portal](https://developer.apple.com/account)

**Identificadores Únicos**

- **Bundle ID iOS**: `com.tudominio.BudgetApp`
- **Bundle ID macOS**: `com.tudominio.BudgetApp-Mac`
- **App Store ID**: Se genera al crear la app en App Store Connect

### Fase 1: Preparación del Proyecto

**1.1 Configurar Versión y Build Number**

En Xcode, para cada target:

1. Seleccionar el target `BudgetApp` (iOS)
2. **General** tab → **Identity**
   - **Version**: `1.0.0` (semantic versioning)
   - **Build**: `1` (incrementar con cada build)

3. Repetir para `BudgetApp-Mac`

**Automatización** (opcional):
```bash
# Script para auto-incrementar build number
#!/bin/bash
buildNumber=$(/usr/libexec/PlistBuddy -c "Print CFBundleVersion" "${PROJECT_DIR}/${INFOPLIST_FILE}")
buildNumber=$(($buildNumber + 1))
/usr/libexec/PlistBuddy -c "Set :CFBundleVersion $buildNumber" "${PROJECT_DIR}/${INFOPLIST_FILE}"
```

**1.2 Configurar App Icons**

**iOS/iPadOS App Icon**
Requerimientos:
- **Tamaños necesarios**: 1024x1024px (App Store), 180x180px (iPhone), 167x167px (iPad)
- **Formato**: PNG sin transparencia
- **Color space**: sRGB o P3

Agregar en `Assets.xcassets`:
1. Right-click → **App Icons & Launch Images** → **New iOS App Icon**
2. Arrastrar imagen 1024x1024px
3. Xcode genera automáticamente otros tamaños

**macOS App Icon**
- **Tamaños**: 1024x1024px, 512x512px, 256x256px, 128x128px, 64x64px, 32x32px, 16x16px
- **Formato**: ICNS o PNG
- Usar **Icon Composer** o herramienta de terceros

**Herramientas recomendadas**:
- [SF Symbols](https://developer.apple.com/sf-symbols/) para iconografía
- [Icon Set Creator](https://apps.apple.com/app/icon-set-creator/id939343785)
- [AppIconBuilder](https://www.appiconbuilder.com/)

**1.3 Configurar Privacy Manifest**

Crear `PrivacyInfo.xcprivacy`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>NSPrivacyTracking</key>
    <false/>
    <key>NSPrivacyTrackingDomains</key>
    <array/>
    <key>NSPrivacyCollectedDataTypes</key>
    <array>
        <dict>
            <key>NSPrivacyCollectedDataType</key>
            <string>NSPrivacyCollectedDataTypeFinancialInfo</string>
            <key>NSPrivacyCollectedDataTypeLinked</key>
            <false/>
            <key>NSPrivacyCollectedDataTypeTracking</key>
            <false/>
            <key>NSPrivacyCollectedDataTypePurposes</key>
            <array>
                <string>NSPrivacyCollectedDataTypePurposeAppFunctionality</string>
            </array>
        </dict>
    </array>
    <key>NSPrivacyAccessedAPITypes</key>
    <array>
        <dict>
            <key>NSPrivacyAccessedAPIType</key>
            <string>NSPrivacyAccessedAPICategoryFileTimestamp</string>
            <key>NSPrivacyAccessedAPITypeReasons</key>
            <array>
                <string>C617.1</string>
            </array>
        </dict>
    </array>
</dict>
</plist>
```

### Fase 2: Code Signing y Provisioning

**2.1 Crear App IDs**

En [Apple Developer Portal](https://developer.apple.com/account):

1. **Certificates, Identifiers & Profiles** → **Identifiers**
2. Click **+** para crear nuevo App ID
3. Configurar:
   - **Description**: Budget App (iOS)
   - **Bundle ID**: `com.tudominio.BudgetApp` (Explicit)
   - **Capabilities**: Marcar iCloud, Push Notifications
4. Click **Continue** y **Register**

Repetir para macOS con Bundle ID: `com.tudominio.BudgetApp-Mac`

**2.2 Configurar Automatic Signing (Recomendado)**

En Xcode:
1. Seleccionar target
2. **Signing & Capabilities**
3. Marcar **Automatically manage signing**
4. Seleccionar **Team**
5. Xcode maneja certificados automáticamente

### Fase 3: Assets para App Store

**3.1 Screenshots Requeridos**

**iOS**
- **iPhone 6.7"** (iPhone 15 Pro Max): 1290 x 2796 px, Portrait, 3-10 capturas
- **iPhone 6.5"** (iPhone 11 Pro Max): 1242 x 2688 px, 3-10 capturas
- **iPad Pro 12.9" (6th gen)**: 2048 x 2732 px, Portrait y Landscape, 3-10 capturas

**macOS**
- Resolución mínima: 1280 x 800 px
- Resolución máxima: 2880 x 1800 px
- Cantidad: 1-10 capturas

**Tips para Screenshots**:
- Mostrar características principales
- Incluir UI real (no mockups)
- Usar datos realistas
- Evitar texto sobre imágenes (usar captions)
- Consistencia visual

**3.2 Crear Screenshots con Xcode**

```swift
// En UI Tests
func testTakeScreenshots() {
    let app = XCUIApplication()
    app.launch()
    
    // Dashboard screenshot
    app.tabBars.buttons["Dashboard"].tap()
    sleep(2)
    takeScreenshot(name: "Dashboard")
    
    // Budget Planning screenshot
    app.tabBars.buttons["Budget"].tap()
    sleep(2)
    takeScreenshot(name: "Budget_Planning")
    
    // Tracking screenshot
    app.tabBars.buttons["Tracking"].tap()
    sleep(2)
    takeScreenshot(name: "Tracking")
}

func takeScreenshot(name: String) {
    let screenshot = XCUIScreen.main.screenshot()
    let attachment = XCTAttachment(screenshot: screenshot)
    attachment.name = name
    attachment.lifetime = .keepAlways
    add(attachment)
}
```

### Fase 4: App Store Connect

**4.1 Crear Nueva App**

1. Ir a [App Store Connect](https://appstoreconnect.apple.com)
2. **My Apps** → Click **+** → **New App**
3. Configurar:
   - **Platform**: iOS
   - **Name**: Budget Planner (disponible globalmente)
   - **Primary Language**: Spanish (o tu idioma principal)
   - **Bundle ID**: Seleccionar el creado anteriormente
   - **SKU**: `budgetapp-ios-001` (identificador interno único)
   - **User Access**: Full Access

**4.2 Completar Metadata**

**App Information**
- **Name**: Budget Planner (máximo 30 caracteres)
- **Subtitle**: Personal finance management made simple (máximo 30 caracteres)
- **Privacy Policy URL**: https://tudominio.com/privacy (requerido)
- **Category**: 
  - Primary: Finance
  - Secondary: Productivity

**Version Information (1.0)**
- **What's New in This Version**:
```
Welcome to Budget Planner!

• Intuitive budget planning with monthly tracking
• Real-time transaction recording
• Beautiful charts and insights
• Automatic iCloud sync across devices
• Dark mode support
• Native iOS, iPadOS, and macOS apps

Start managing your finances with ease!
```

- **Description**:
```
Budget Planner is the most intuitive way to manage your personal finances on iPhone, iPad, and Mac.

FEATURES:

📊 Budget Planning
• Create custom income, expense, and savings categories
• Plan your budget month by month
• Track yearly totals across multiple years
• Real-time balance calculations

💰 Transaction Tracking
• Record individual transactions instantly
• Automatic categorization
• Running balance tracking
• Search and filter transactions

📈 Visual Insights
• Beautiful charts powered by Swift Charts
• Monthly income vs expenses comparison
• Expense breakdown by category
• Savings progress tracking
• Annual comparisons

☁️ iCloud Sync
• Automatic sync across all your Apple devices
• Offline support with background sync
• Secure and private - your data stays yours

🎨 Beautiful Design
• Modern iOS 17 design with liquid glass effects
• Dark mode support
• Optimized for iPhone, iPad, and Mac

💪 Powerful Features
• Export to CSV
• Multiple years support
• Custom categories
• Detailed reports

PRIVACY & SECURITY:
Your financial data is private and secure. All data is stored locally on your device and synced via your private iCloud account. We don't collect or sell your data.

Download Budget Planner today and take control of your finances!
```

- **Keywords** (máximo 100 caracteres):
```
budget,finance,money,expense,income,savings,tracking,planner,personal finance
```

**Pricing and Availability**
- **Price**: Free (o seleccionar tier)
- **Availability**: All countries (o seleccionar)

**4.3 App Privacy (Privacy Nutrition Labels)**

⚠️ **CRÍTICO**: Estos labels aparecen en el App Store. Deben ser 100% precisos.

#### Paso 1: Privacy Questions

1. En App Store Connect → **App Privacy**
2. Click **Get Started**

**Do you collect data from this app?**
- **Respuesta**: **Yes**

#### Paso 2: Data Types Collected (Detallado)

**Financial Info** ✅
- **Type**: Financial Info
- **Linked to User**: ❌ No (solo si NO usas accounts)
- **Linked to User**: ✅ Yes (si implementas Sign in with Apple/Google)
- **Used for Tracking**: ❌ No
- **Purpose**: **App Functionality**
- **Data Collected**:
  - Transaction history
  - Budget planning data
  - Account balances
  - Savings goals

**Contact Info** (Solo si usas auth con email)
- **Type**: Email Address
- **Linked to User**: ✅ Yes
- **Used for Tracking**: ❌ No
- **Purpose**: **App Functionality**
- **Usage**: Optional sign-in

**Identifiers** (Solo si usas Sign in with Apple/Google)
- **Type**: User ID
- **Linked to User**: ✅ Yes
- **Used for Tracking**: ❌ No
- **Purpose**: **App Functionality**
- **Usage**: iCloud sync

**Usage Data** (Si habilitas analytics)
- **Type**: Crash Data
- **Linked to User**: ❌ No
- **Used for Tracking**: ❌ No
- **Purpose**: **Analytics**
- **Usage**: Improve app stability

#### Paso 3: Data Use

**We use this data to**:
- ✅ App Functionality
- ❌ Developer Advertising
- ❌ Third-Party Advertising
- ❌ Analytics (a menos que lo habilites)
- ❌ Product Personalization
- ❌ Other Purposes

#### Paso 4: Third-Party Partners

**Do you or your third-party partners collect data from this app for tracking purposes?**
- **Respuesta**: **No**

**Explanation**:
- No third-party SDKs
- No analytics (or opt-in only)
- No advertising
- Only Apple's CloudKit (first-party)

#### Ejemplo Completo de Respuestas

```
Privacy Practices

Data Used to Track You:
• None

Data Linked to You:
• Financial Info (Transaction history, budgets, balances)
• Email Address (Optional, for sign-in only)
• User ID (iCloud sync)

Data Not Linked to You:
• Crash Data (Optional, for improving stability)

Privacy Policy:
https://budgetapp.com/privacy
```

**4.4 Age Rating**

⚠️ **REQUERIDO**: Completa el cuestionario de Age Rating

#### Cuestionario App Store Connect

**1. Cartoon or Fantasy Violence**: No
**2. Realistic Violence**: No
**3. Prolonged Graphic or Sadistic Realistic Violence**: No
**4. Profanity or Crude Humor**: No
**5. Mature/Suggestive Themes**: No
**6. Horror/Fear Themes**: No
**7. Medical/Treatment Information**: No
**8. Alcohol, Tobacco, or Drug Use or References**: No
**9. Simulated Gambling**: No
**10. Sexual Content or Nudity**: No
**11. Graphic Sexual Content and Nudity**: No
**12. Unrestricted Web Access**: No
**13. Gambling and Contests**: No

#### Rating Result

**iOS**: **4+** (Everyone)
**macOS**: **4+** (Everyone)

**Content Descriptors**: None

**Reasoning**:
- Personal finance management tool
- User-generated data only
- No external content
- No social features
- No advertising
- Safe for all ages

**4.5 Demo Account for Reviewers**

⚠️ **IMPORTANTE**: Si tu app requiere login (Sign in with Apple/Google), DEBES proveer demo account.

#### App Review Information

**Demo Account**:
```
Username: reviewer@budgetapp.com
Password: BudgetReview2024!

Notes:
- Account pre-populated with sample data
- Demonstrates all features
- No real financial data
```

**Alternative**: Si implementas "Skip" / Local-only mode:
```
Demo Instructions:
1. Launch app
2. Tap "Skip" on welcome screen
3. App works with local data only
4. All features available offline
```

#### Testing Notes for Reviewers

```
Thank you for reviewing Budget Planner!

FEATURES TO TEST:
1. Budget Planning: Create categories, add monthly budgets
2. Transaction Tracking: Add/edit/delete transactions
3. Dashboard: View charts and metrics
4. iCloud Sync: Works automatically in background (optional)

IMPORTANT NOTES:
- No external dependencies or servers
- All data stored locally/iCloud
- No third-party services except Apple (CloudKit)
- Financial data is demo data only
- Works 100% offline

DEMO ACCOUNT (optional):
Email: reviewer@budgetapp.com
Password: BudgetReview2024!

OR: Tap "Skip" on welcome screen for local-only mode

Please let us know if you have any questions!

Contact: support@budgetapp.com
Phone: +1 (555) 123-4567
```

### Fase 5: Build y Archive

**5.1 Limpiar y Compilar**

```bash
# Limpiar build folder
⌘ + Shift + K (Clean Build Folder)

# O via terminal
xcodebuild clean -project BudgetApp.xcodeproj -scheme BudgetApp
```

**5.2 Archive**

1. Seleccionar scheme **BudgetApp**
2. Seleccionar destino: **Any iOS Device (arm64)**
3. **Product** → **Archive**
4. Esperar a que termine el proceso (puede tardar varios minutos)

**5.3 Validar Archive**

En Organizer:
1. **Window** → **Organizer** (⌘ + Shift + Option + O)
2. Seleccionar el archive
3. Click **Validate App**
4. Seleccionar opciones:
   - [x] Upload your app's symbols
   - [x] Manage version and build number
5. Click **Validate**
6. Verificar que no haya errores

**Errores comunes**:
- Missing compliance: Agregar exportación de criptografía en Info.plist
- Invalid provisioning profile: Regenerar en Developer Portal
- Missing icons: Verificar todos los tamaños

**5.4 Upload a App Store Connect**

1. En Organizer, click **Distribute App**
2. Seleccionar **App Store Connect**
3. Click **Upload**
4. Seleccionar opciones:
   - [x] Upload your app's symbols (para crash reports)
   - [x] Manage version and build number
5. Seleccionar signing: **Automatically manage signing**
6. Click **Upload**
7. Esperar (puede tardar 10-30 minutos)

### Fase 6: TestFlight

**6.1 Internal Testing**

1. En App Store Connect → **TestFlight**
2. Seleccionar build subido
3. **Internal Testing** → **App Store Connect Users**
4. Agregar testers internos (máximo 100)
5. Click **Save**
6. Testers recibirán email/notificación

**6.2 External Testing**

1. **TestFlight** → **External Testing**
2. Click **+** para crear nuevo grupo
3. Nombrar grupo (ej: "Beta Testers")
4. Agregar testers (hasta 10,000)
5. Seleccionar build
6. Click **Submit for Review**

**Nota**: External testing requiere revisión de Apple (24-48 horas)

### Fase 7: Submission para Review

**7.1 Preparación Final**

Verificar checklist:
- [ ] Todos los screenshots subidos
- [ ] Metadata completo
- [ ] Privacy policy actualizada
- [ ] App review information completa
- [ ] Build procesado y listo
- [ ] TestFlight testing completado
- [ ] Bugs críticos resueltos

**7.2 Completar App Review Information**

En **App Store** tab → **App Review Information**:

**Contact Information**:
- First Name
- Last Name
- Phone Number
- Email

**Notes** (información para reviewers):
```
Thank you for reviewing Budget Planner!

FEATURES TO TEST:
1. Budget Planning: Create categories, add monthly budgets
2. Transaction Tracking: Add/edit/delete transactions
3. Dashboard: View charts and metrics
4. iCloud Sync: Works automatically in background

IMPORTANT NOTES:
- No external dependencies
- All data stored locally/iCloud
- No third-party services
- Financial data is demo data only

Please let us know if you have any questions!
```

**7.3 Submit para Review**

1. Click **Submit for Review** (botón azul en esquina superior derecha)
2. Confirmar información
3. Responder preguntas adicionales:
   - **Advertising Identifier**: No
   - **Content Rights**: Confirmar que tienes derechos
4. Click **Submit**

### Fase 8: App Review Process

**8.1 Timeline Esperado**

- **In Review**: 24-48 horas (promedio)
- **Peak times**: Puede tardar hasta 5-7 días
- **Rechazos**: Común en primera submission

**8.2 Estados del Review**

1. **Waiting for Review**: En cola
2. **In Review**: Siendo revisado activamente
3. **Pending Developer Release**: Aprobado, esperando release
4. **Ready for Sale**: Publicado en App Store
5. **Rejected**: Requiere cambios

**8.3 Si es Rechazado**

**Razones comunes**:
- Crashes o bugs
- Metadata inexacta
- Privacy policy faltante
- Funcionalidad incompleta
- Violación de guidelines

**Acciones**:
1. Leer razón de rechazo en Resolution Center
2. Resolver issues identificados
3. Responder a reviewer (si es malentendido)
4. O hacer cambios y resubmit

**8.4 Release**

**Opción 1: Automatic Release**
- App se publica automáticamente al ser aprobada

**Opción 2: Manual Release**
1. En **App Store** → **Version Release**
2. Seleccionar **Manually release this version**
3. Cuando esté aprobado, click **Release this version**

### Fase 9: Post-Release

**9.1 Monitorear Métricas**

En App Store Connect → **Analytics**:
- Downloads
- Sessions
- Active devices
- Crashes
- Ratings y reviews

**9.2 Crash Reports**

**Xcode Organizer**:
1. **Window** → **Organizer**
2. **Crashes** tab
3. Analizar crashes más frecuentes
4. Simbolicar crashes si es necesario

**9.3 Ratings y Reviews**

- Responder a reviews (especialmente negativos)
- Agradecer feedback positivo
- Resolver issues mencionados en updates

**9.4 Updates**

Para updates:
1. Incrementar version number (1.0.0 → 1.0.1 o 1.1.0)
2. Incrementar build number
3. Crear nuevo build
4. Archive y upload
5. En App Store Connect, crear **New Version**
6. Completar "What's New"
7. Submit para review

### Mac App Store (Proceso Paralelo)

**Diferencias Clave**

#### 1. Sandboxing (Obligatorio para Mac App Store)

⚠️ **CRÍTICO**: El sandboxing es OBLIGATORIO para Mac App Store. Si no lo configuras, tu app será rechazada.

##### BudgetApp-Mac.entitlements (Completo)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <!-- ==================== APP SANDBOX (OBLIGATORIO) ==================== -->
    
    <key>com.apple.security.app-sandbox</key>
    <true/>
    
    <!-- ==================== FILE ACCESS ==================== -->
    
    <!-- User Selected Files (para export/import) -->
    <key>com.apple.security.files.user-selected.read-write</key>
    <true/>
    
    <!-- Downloads Folder -->
    <key>com.apple.security.files.downloads.read-write</key>
    <true/>
    
    <!-- Documents Folder (si necesitas acceso directo) -->
    <key>com.apple.security.files.user-selected.read-only</key>
    <true/>
    
    <!-- ==================== NETWORK ==================== -->
    
    <!-- Network Client (para CloudKit) -->
    <key>com.apple.security.network.client</key>
    <true/>
    
    <!-- Network Server (NO necesario para esta app) -->
    <key>com.apple.security.network.server</key>
    <false/>
    
    <!-- ==================== iCLOUD ==================== -->
    
    <!-- iCloud Container -->
    <key>com.apple.developer.icloud-container-identifiers</key>
    <array>
        <string>iCloud.com.tudominio.BudgetApp</string>
    </array>
    
    <!-- iCloud Services -->
    <key>com.apple.developer.icloud-services</key>
    <array>
        <string>CloudKit</string>
    </array>
    
    <!-- Ubiquity Key-Value Store -->
    <key>com.apple.developer.ubiquity-kvstore-identifier</key>
    <string>$(TeamIdentifierPrefix)com.tudominio.BudgetApp</string>
    
    <!-- App Groups (para compartir datos entre targets) -->
    <key>com.apple.security.application-groups</key>
    <array>
        <string>group.com.tudominio.BudgetApp</string>
    </array>
    
    <!-- ==================== OTHER ==================== -->
    
    <!-- Printing (si implementas export a PDF con impresión) -->
    <key>com.apple.security.print</key>
    <true/>
    
    <!-- Temporary Files (para export temporal) -->
    <key>com.apple.security.temporary-exception.files.absolute-path.read-write</key>
    <array>
        <string>/tmp/</string>
    </array>
</dict>
</plist>
```

##### Testing de Sandboxing

```bash
# Verificar que la app funciona con sandboxing
# 1. Archive la app
# 2. Export sin sign
# 3. Correr con sandbox habilitado:

codesign -f -s - --entitlements BudgetApp-Mac.entitlements BudgetApp.app
sandbox-exec -f /tmp/sandbox.sb /Applications/BudgetApp.app/Contents/MacOS/BudgetApp
```

##### Permisos Comunes y Cuándo Usarlos

| Permiso | Usar Si | No Usar Si |
|---------|---------|------------|
| `files.user-selected.read-write` | Export/Import de reportes | ✅ |
| `files.downloads.read-write` | Guardar en Downloads | ✅ |
| `network.client` | CloudKit, APIs | ✅ |
| `network.server` | Corres servidor local | ❌ (no aplica) |
| `camera` | Escaneo de recibos | ❌ (no en v1.0) |
| `microphone` | Dictado de notas | ❌ (no en v1.0) |
| `print` | Imprimir reportes | ✅ (futuro) |

#### 2. macOS Notarization (Para distribución fuera de Mac App Store)

⚠️ **IMPORTANTE**: Si distribuyes fuera del Mac App Store (ej: descarga directa), DEBES notarizar.

##### Prerrequisitos

1. **Apple Developer ID Application Certificate**:
   - En Xcode → Preferences → Accounts → Manage Certificates
   - Click **+** → **Developer ID Application**

2. **App-Specific Password**:
   - Ir a [appleid.apple.com](https://appleid.apple.com)
   - Sign In → Security → App-Specific Passwords
   - Generar con nombre "Notarization"

##### Proceso de Notarization

**Paso 1: Archive con Developer ID**

```bash
# 1. Archive en Xcode
Product → Archive

# 2. Export con Developer ID
- Seleccionar "Developer ID" (NO App Store)
- Automatic signing
- Export
```

**Paso 2: Crear DMG o PKG**

```bash
# Opción A: Crear DMG
hdiutil create -volname "Budget Planner" \
    -srcfolder "/path/to/BudgetApp.app" \
    -ov -format UDZO \
    "BudgetPlanner-1.0.0.dmg"

# Opción B: Crear PKG (installer)
productbuild --component BudgetApp.app /Applications \
    --sign "Developer ID Installer: Your Name (TEAM_ID)" \
    BudgetPlanner-1.0.0.pkg
```

**Paso 3: Notarize**

```bash
# Usando notarytool (Xcode 13+)
xcrun notarytool submit BudgetPlanner-1.0.0.dmg \
    --apple-id "your-email@example.com" \
    --team-id "YOUR_TEAM_ID" \
    --password "xxxx-xxxx-xxxx-xxxx" \
    --wait

# Ver resultados
xcrun notarytool log <submission-id> \
    --apple-id "your-email@example.com" \
    --team-id "YOUR_TEAM_ID" \
    --password "xxxx-xxxx-xxxx-xxxx"
```

**Paso 4: Staple Ticket**

```bash
# Staple el ticket de notarización al DMG
xcrun stapler staple BudgetPlanner-1.0.0.dmg

# Verificar
xcrun stapler validate BudgetPlanner-1.0.0.dmg
```

**Paso 5: Verify**

```bash
# Verificar que Gatekeeper lo acepta
spctl -a -vv -t install BudgetPlanner-1.0.0.dmg

# Output esperado:
# BudgetPlanner-1.0.0.dmg: accepted
# source=Notarized Developer ID
```

##### Automatizar Notarization con Script

```bash
#!/bin/bash
# notarize.sh

APP_PATH="$1"
BUNDLE_ID="com.tudominio.BudgetApp"
APPLE_ID="your-email@example.com"
TEAM_ID="YOUR_TEAM_ID"
PASSWORD="xxxx-xxxx-xxxx-xxxx"  # App-specific password
VERSION="1.0.0"

# Create DMG
echo "Creating DMG..."
hdiutil create -volname "Budget Planner" \
    -srcfolder "$APP_PATH" \
    -ov -format UDZO \
    "BudgetPlanner-$VERSION.dmg"

# Submit for notarization
echo "Submitting for notarization..."
SUBMISSION_ID=$(xcrun notarytool submit "BudgetPlanner-$VERSION.dmg" \
    --apple-id "$APPLE_ID" \
    --team-id "$TEAM_ID" \
    --password "$PASSWORD" \
    --wait \
    --output-format json | jq -r '.id')

echo "Submission ID: $SUBMISSION_ID"

# Check status
STATUS=$(xcrun notarytool info "$SUBMISSION_ID" \
    --apple-id "$APPLE_ID" \
    --team-id "$TEAM_ID" \
    --password "$PASSWORD" \
    --output-format json | jq -r '.status')

if [ "$STATUS" = "Accepted" ]; then
    echo "✅ Notarization successful!"
    
    # Staple
    echo "Stapling ticket..."
    xcrun stapler staple "BudgetPlanner-$VERSION.dmg"
    
    # Verify
    echo "Verifying..."
    spctl -a -vv -t install "BudgetPlanner-$VERSION.dmg"
    
    echo "✅ Ready for distribution!"
else
    echo "❌ Notarization failed: $STATUS"
    
    # Get log
    xcrun notarytool log "$SUBMISSION_ID" \
        --apple-id "$APPLE_ID" \
        --team-id "$TEAM_ID" \
        --password "$PASSWORD"
    
    exit 1
fi
```

##### Errores Comunes de Notarization

| Error | Causa | Solución |
|-------|-------|----------|
| "The executable does not have the hardened runtime enabled" | Falta Hardened Runtime | Habilitar en Build Settings |
| "The signature does not include a secure timestamp" | Timestamp faltante | Usar `--timestamp` en codesign |
| "The binary uses restricted segments" | `__RESTRICT` segment | Rebuild sin ese segment |
| "Invalid entitlements" | Entitlements incompatibles | Verificar sandbox entitlements |

##### Hardened Runtime Setup

En Xcode → Target → Signing & Capabilities:

1. Click **+ Capability**
2. Agregar **Hardened Runtime**
3. Habilitar:
   - [x] Allow JIT Compilation (si usas)
   - [x] Allow Unsigned Executable Memory (si usas)
   - [x] Allow DYLD Environment Variables (dev only)
   - [x] Disable Library Validation (si cargas plugins)

**Para BudgetApp**: Solo necesitas el básico, sin opciones adicionales.

#### 3. Screenshots (macOS)

- **Resolución mínima**: 1280 x 800 px
- **Resolución máxima**: 2880 x 1800 px
- **Cantidad**: 1-10 capturas
- **Formato**: PNG o JPEG

#### 4. Categorías

- **Primary**: Finance
- **Secondary**: Business

#### 5. Pricing

- Puede ser diferente de iOS
- Considerar: Mac users expect fuller features
- Recomendación: Mismo precio que iOS

### Automatización con Fastlane

**Instalación**

```bash
# Instalar fastlane
sudo gem install fastlane -NV

# O via Homebrew
brew install fastlane
```

**Configuración**

```ruby
# Fastfile
default_platform(:ios)

platform :ios do
  desc "Build and upload to TestFlight"
  lane :beta do
    increment_build_number
    build_app(
      scheme: "BudgetApp",
      export_method: "app-store"
    )
    upload_to_testflight(
      skip_waiting_for_build_processing: true
    )
  end
  
  desc "Upload to App Store"
  lane :release do
    build_app(
      scheme: "BudgetApp",
      export_method: "app-store"
    )
    upload_to_app_store(
      submit_for_review: true,
      automatic_release: false,
      force: true,
      metadata_path: "./fastlane/metadata"
    )
  end
  
  desc "Take screenshots"
  lane :screenshots do
    capture_screenshots(
      scheme: "BudgetAppUITests"
    )
  end
end
```

**Uso**

```bash
# Upload a TestFlight
fastlane ios beta

# Upload a App Store
fastlane ios release

# Generar screenshots
fastlane ios screenshots
```

### Checklist Final de Deployment

**Pre-Submission**
- [ ] Version y build numbers correctos
- [ ] App icons en todos los tamaños
- [ ] Launch screen configurado
- [ ] Capabilities habilitados
- [ ] Privacy manifest incluido
- [ ] Code signing configurado
- [ ] Archive validado exitosamente
- [ ] TestFlight testing completado

**App Store Connect**
- [ ] Metadata completo (todos los idiomas)
- [ ] Screenshots (todos los tamaños)
- [ ] App preview videos (opcional)
- [ ] Privacy policy URL
- [ ] Support URL
- [ ] Age rating completado
- [ ] Pricing configurado
- [ ] Build seleccionado

**Legal**
- [ ] Términos de servicio
- [ ] Privacy policy
- [ ] Export compliance
- [ ] Content rights

**Post-Release**
- [ ] Monitorear crashes
- [ ] Responder a reviews
- [ ] Plan de updates
- [ ] Marketing strategy

---

## Recursos y Referencias

### Documentación Oficial
- [SwiftData Documentation](https://developer.apple.com/documentation/swiftdata)
- [Swift Charts Documentation](https://developer.apple.com/documentation/charts)
- [CloudKit Documentation](https://developer.apple.com/documentation/cloudkit)
- [SwiftUI Documentation](https://developer.apple.com/documentation/swiftui)
- [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- [App Store Connect Help](https://developer.apple.com/help/app-store-connect/)

### Tutoriales Recomendados
- WWDC 2023: Meet SwiftData
- WWDC 2023: Build an app with SwiftData
- WWDC 2022: Hello Swift Charts
- WWDC 2023: Sync CloudKit with SwiftData

### Herramientas
- Xcode 15+
- SF Symbols (para iconos)
- SF Symbols App (para explorar iconos)
- CloudKit Dashboard
- TestFlight (para beta testing)
- Fastlane (para automatización)
- Accessibility Inspector (para testing de accesibilidad)
- Color Contrast Analyzer (para verificar contraste)
- Instruments (para performance profiling)
- Transporter (upload alternativo)

### Comunidad
- [Apple Developer Forums](https://developer.apple.com/forums/)
- [Swift Forums](https://forums.swift.org/)
- [Stack Overflow - App Store](https://stackoverflow.com/questions/tagged/app-store)

---

## Notas Finales

### Ventajas sobre Google Sheets/Apps Script

1. **Performance**: Nativo vs web-based
2. **Offline**: Funciona sin conexión
3. **Sync**: Automático entre dispositivos
4. **UX**: Optimizado para cada plataforma con liquid glass effects
5. **Integración**: Widgets, Shortcuts, Siri
6. **Seguridad**: FaceID/TouchID, encriptación
7. **Escalabilidad**: Mejor manejo de grandes datasets
8. **Accesibilidad**: VoiceOver, Dynamic Type, Reduce Motion nativos
9. **Design**: Cumple con Apple HIG y usa efectos modernos
10. **Localización**: Soporte nativo para múltiples idiomas (Inglés/Español)

### Consideraciones

- Requiere Apple Developer account ($99/año)
- Deployment target: iOS 17+, macOS 14+
- iCloud storage cuenta en cuota del usuario
- Testing en múltiples dispositivos recomendado
- Proceso de review puede tardar hasta 7 días
- Mantenimiento continuo para nuevas versiones de iOS/macOS

---

**Última actualización**: Noviembre 2024
**Versión**: 1.0
**Autor**: Andrés Celis


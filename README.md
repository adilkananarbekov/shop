# Neo-Store

A modern, feature-rich e-commerce mobile application built with Flutter, demonstrating Clean Architecture principles and custom state management.

## 📱 Features

-   **Modern UI/UX**:
    -   "Neo-Minimalist" design aesthetic with a Deep Violet and Teal color scheme.
    -   **Hero Animations**: Seamless transitions between product lists and details.
    -   **Shimmer Loading**: Polished loading states for images.
    -   **Dark Mode**: Native dark theme support.
-   **Shopping Cart**:
    -   Add/Remove items.
    -   Real-time total calculation.
    -   **Persistence**: Cart contents are saved locally and restored on app restart.
-   **Navigation**:
    -   Declarative routing using `go_router`.
    -   Bottom Navigation Bar support.

## 🏗 Architecture

This project follows **Clean Architecture** to ensure separation of concerns and maintainability:

```
lib/
├── core/           # Shared UI components and utilities
├── features/
│   └── shop/
│       ├── data/           # Repositories & Data Sources (e.g., InMemoryCart)
│       ├── domain/         # Entities & Abstract Repositories (Pure Dart)
│       └── presentation/   # Widgets, Pages & State Management
└── main.dart       # Entry point & Dependency Injection
```

### State Management
Instead of relying on heavy external libraries for simple state, this project uses a custom **InheritedWidget** solution (`CartProvider`) to manage the shopping cart state efficiently and propagate changes down the widget tree.

### Persistence
Cart data is persisted using `shared_preferences`, with custom JSON serialization for domain entities (`Product`, `CartItem`).

## 🛠 Tech Stack

-   **Flutter**: UI Toolkit
-   **GoRouter**: Routing & Navigation
-   **SharedPreferences**: Local Data Persistence
-   **Provider**: Dependency Injection (Service Locator)
-   **Flutter Test**: Unit Testing

## 🚀 Getting Started

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    ```

2.  **Install dependencies**:
    ```bash
    flutter pub get
    ```

3.  **Run the app**:
    ```bash
    flutter run
    ```

## 🧪 Testing

The project includes unit tests for the core business logic and persistence.

Run tests using:
```bash
flutter test
```

## 📂 Key Files

-   `lib/main.dart`: App entry point and Route configuration.
-   `lib/features/shop/presentation/state/cart_provider.dart`: Custom State Management logic.
-   `lib/features/shop/presentation/pages/product_details_page.dart`: Product Details UI with Hero animation.
-   `lib/features/shop/data/models/in_memory_cart.dart`: Cart implementation logic.

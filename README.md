<table>
  <tr>
    <td width="150">
      <img src="assets/logo.png" width="120" alt="CapStyle Logo">
    </td>
    <td>
      <h1>CapStyle</h1>
      <em>"Encuentra tu estilo perfecto"</em>
    </td>
  </tr>
</table>

![Banner](https://img.shields.io/badge/CapStyle-v1.0.0-blueviolet?style=for-the-badge)

![Powered by HTML5](https://img.shields.io/badge/Powered%20by-HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Powered by CSS3](https://img.shields.io/badge/Styled%20with-CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Powered by JavaScript](https://img.shields.io/badge/Logic-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 💡 Sobre CapStyle

**CapStyle** es una tienda en línea premium de gorras con un diseño moderno y elegante. Incluye sistema de carrito de compras, autenticación de usuarios y catálogo dinámico de productos.

### ✨ Características Principales

* **Catálogo Dinámico** - Productos filtrados por categoría
* **Carrito de Compras** - Sistema completo de e-commerce
* **Autenticación** - Login y registro con modales
* **Diseño Premium** - UI/UX moderno con animaciones
* **Marcas Destacadas** - New Era, Nike, Adidas, Supreme

### 🔄 Experiencia de Compra

```mermaid
graph TD
    A[👤 Cliente] -->|Visita| B[🏠 Home]
    B -->|Explora| C[🧢 Catálogo]
    C -->|Filtra| D{📂 Categorías}
    D -->|Snapback| E[Snapback]
    D -->|Fitted| F[Fitted]
    D -->|Trucker| G[Trucker]
    D -->|Beanie| H[Beanie]
    C -->|Agrega| I[🛒 Carrito]
    I -->|Checkout| J[💳 Pago]
    B -->|Registra| K[📝 Crear Cuenta]
    B -->|Login| L[🔐 Iniciar Sesión]
    style I fill:#8B5CF6,stroke:#333,stroke-width:2px,color:#fff
    style C fill:#6366F1,stroke:#333,stroke-width:2px,color:#fff
```

---

## ✨ Características Destacadas

| ⚡ Funcionalidad | 📌 Detalle |
|-----------------|-----------|
| **Carrito Interactivo** | Sidebar con productos y total en tiempo real |
| **Filtros por Categoría** | Snapback, Fitted, Trucker, Beanie |
| **Búsqueda** | Barra de búsqueda con overlay |
| **Modales de Auth** | Login y registro sin recargar página |
| **Newsletter** | Suscripción a ofertas exclusivas |
| **Responsive** | Diseño adaptable + menú hamburguesa |

---

## 🎨 Badges & Estado

![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=for-the-badge&logo=html5)
![CSS3](https://img.shields.io/badge/CSS3-Animations-1572B6?style=for-the-badge&logo=css3)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript)
![Status](https://img.shields.io/badge/Status-Completado-success?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

---

## ⚙️ Instalación y Uso

### 1️⃣ Clonar el Repositorio

```bash
git clone https://github.com/JoseEduardoGR/CapStyle.git
cd CapStyle
```

### 2️⃣ Abrir en Navegador

Opción A - Directamente:
```bash
open index.html
```

Opción B - Con servidor local:
```bash
# Python 3
python3 -m http.server 8000

# Node.js (si tienes live-server)
npx live-server
```

Abre `http://localhost:8000` en tu navegador.

---

## 📂 Estructura del Proyecto

```
CAPSTYLE/
├── assets/
│   ├── logo.png             # Logo de la marca
│   └── isotipo light.png    # Isotipo
├── css/
│   ├── styles.css           # Estilos principales
│   └── auth-styles.css      # Estilos de autenticación
├── js/
│   ├── script.js            # Lógica principal
│   └── auth.js              # Lógica de autenticación
├── api/                     # Endpoints de API
├── classes/                 # Clases PHP
├── config/                  # Configuración
├── index.html               # Página principal
├── dashboard.html           # Panel de usuario
├── LICENSE                  # Licencia MIT
└── README.md                # Este archivo
```

---

## 🧢 Categorías de Productos

| Categoría | Descripción | Productos |
|-----------|-------------|-----------|
| **Snapback** | Gorras ajustables urbanas | 120+ |
| **Fitted** | Ajuste perfecto, máximo confort | 85+ |
| **Trucker** | Estilo clásico con malla | 95+ |
| **Beanie** | Gorros de invierno | 60+ |

---

## 🏷️ Marcas Disponibles

<div align="center">

| NEW ERA | NIKE | ADIDAS | SUPREME | MITCHELL & NESS | 47 BRAND |
|:-------:|:----:|:------:|:-------:|:---------------:|:--------:|
| ⭐ | ⭐ | ⭐ | ⭐ | ⭐ | ⭐ |

</div>

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Uso |
|------------|-----|
| **HTML5** | Estructura semántica |
| **CSS3** | Estilos, animaciones, Grid/Flexbox |
| **JavaScript** | Carrito, filtros, modales |
| **Font Awesome** | Iconografía |

---

## 🏆 Créditos

**JoseEduardoGR** – Desarrollo y diseño.

💻 Proyecto educativo de preparatoria.

---

## 📄 Licencia

Este proyecto está bajo la **Licencia MIT** - ver el archivo [LICENSE](LICENSE) para más detalles.

---

<div align="center">
  <p>🧢 Hecho con ❤️ por <a href="https://github.com/JoseEduardoGR">JoseEduardoGR</a></p>
  <p>¡Más de 500 modelos de 50+ marcas!</p>
</div>

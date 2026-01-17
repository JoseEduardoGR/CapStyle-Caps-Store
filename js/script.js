// Mobile Navigation Toggle
const hamburger = document.querySelector(".hamburger")
const navMenu = document.querySelector(".nav-menu")

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active")
  navMenu.classList.toggle("active")
})

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((n) =>
  n.addEventListener("click", () => {
    hamburger.classList.remove("active")
    navMenu.classList.remove("active")
  }),
)

// Global Variables
let cart = []
let products = []
let currentFilter = "all"
let currentUser = null

// Sample Products Data
const sampleProducts = [
  {
    id: 1,
    name: "New Era Yankees Snapback",
    brand: "New Era",
    price: 899.0,
    originalPrice: 1199.0,
    category: "snapback",
    image: "/placeholder.svg?height=250&width=250",
    colors: ["Negro", "Azul", "Gris"],
    sizes: ["Ajustable"],
    description: "Gorra snapback oficial de los New York Yankees con bordado de alta calidad.",
    featured: true,
    discount: 25,
  },
  {
    id: 2,
    name: "Nike Dri-FIT Cap",
    brand: "Nike",
    price: 699.0,
    category: "fitted",
    image: "/placeholder.svg?height=250&width=250",
    colors: ["Negro", "Blanco", "Rojo"],
    sizes: ["S/M", "L/XL"],
    description: "Gorra deportiva con tecnología Dri-FIT para máximo rendimiento.",
    featured: true,
  },
  {
    id: 3,
    name: "Adidas Trefoil Trucker",
    brand: "Adidas",
    price: 549.0,
    category: "trucker",
    image: "/placeholder.svg?height=250&width=250",
    colors: ["Negro", "Blanco"],
    sizes: ["Ajustable"],
    description: "Gorra trucker clásica con logo Trefoil bordado.",
    featured: true,
  },
  {
    id: 4,
    name: "Supreme Box Logo Beanie",
    brand: "Supreme",
    price: 1299.0,
    category: "beanie",
    image: "/placeholder.svg?height=250&width=250",
    colors: ["Negro", "Rojo", "Gris"],
    sizes: ["One Size"],
    description: "Gorra de invierno con el icónico logo Box de Supreme.",
    featured: true,
  },
  {
    id: 5,
    name: "Mitchell & Ness Lakers",
    brand: "Mitchell & Ness",
    price: 1099.0,
    category: "snapback",
    image: "/placeholder.svg?height=250&width=250",
    colors: ["Morado", "Amarillo"],
    sizes: ["Ajustable"],
    description: "Gorra vintage de los Lakers con diseño retro auténtico.",
    featured: false,
  },
  {
    id: 6,
    name: "47 Brand Red Sox",
    brand: "47 Brand",
    price: 799.0,
    category: "fitted",
    image: "/placeholder.svg?height=250&width=250",
    colors: ["Azul", "Rojo"],
    sizes: ["7 1/4", "7 1/2", "7 5/8"],
    description: "Gorra fitted oficial de los Boston Red Sox.",
    featured: false,
  },
]

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
  initializeApp()
})

function initializeApp() {
  products = [...sampleProducts]
  loadProducts()
  initializeEventListeners()
  checkAuthStatus()
  initializeAnimations()
}

function initializeEventListeners() {
  // Mobile Navigation
  const hamburger = document.querySelector(".hamburger")
  const navMenu = document.querySelector(".nav-menu")

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active")
      navMenu.classList.toggle("active")
    })
  }

  // Close mobile menu when clicking on a link
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger?.classList.remove("active")
      navMenu?.classList.remove("active")
    })
  })

  // Filter tabs
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", (e) => {
      document.querySelectorAll(".filter-tab").forEach((t) => t.classList.remove("active"))
      e.target.classList.add("active")
      currentFilter = e.target.dataset.filter
      filterProducts()
    })
  })

  // Category cards
  document.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      const category = e.currentTarget.querySelector("h3").textContent.toLowerCase()
      filterByCategory(category)
    })
  })

  // Newsletter form
  const newsletterForm = document.querySelector(".newsletter-form")
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault()
      const email = e.target.querySelector(".newsletter-input").value
      if (email) {
        showToast("¡Gracias por suscribirte! Te enviaremos las mejores ofertas.", "success")
        e.target.querySelector(".newsletter-input").value = ""
      }
    })
  }

  // Header scroll effect
  window.addEventListener("scroll", () => {
    const header = document.querySelector(".header")
    if (window.scrollY > 100) {
      header.style.background = "rgba(255, 255, 255, 0.95)"
      header.style.backdropFilter = "blur(10px)"
    } else {
      header.style.background = "var(--bg-primary)"
      header.style.backdropFilter = "none"
    }
  })

  // Close modals when clicking outside
  window.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal")) {
      closeAllModals()
    }
  })

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllModals()
      closeSearch()
      closeCart()
    }
  })
}

function loadProducts() {
  const productsGrid = document.getElementById("productsGrid")
  if (!productsGrid) return

  const featuredProducts = products.filter((product) => product.featured)
  renderProducts(featuredProducts, productsGrid)
}

function renderProducts(productsToRender, container) {
  container.innerHTML = productsToRender
    .map(
      (product) => `
        <div class="product-card" data-category="${product.category}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-actions">
                    <button class="action-btn favorite-btn" onclick="toggleFavorite(${product.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="action-btn" onclick="showProductModal(${product.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
                ${product.discount ? `<div class="discount">-${product.discount}%</div>` : ""}
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-brand">${product.brand}</p>
                <div class="product-price">
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ""}
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    Agregar al Carrito
                </button>
            </div>
        </div>
    `,
    )
    .join("")
}

function filterProducts() {
  const productsGrid = document.getElementById("productsGrid")
  if (!productsGrid) return

  let filteredProducts = products

  if (currentFilter !== "all") {
    filteredProducts = products.filter((product) => product.category === currentFilter)
  }

  renderProducts(filteredProducts, productsGrid)
}

function filterByCategory(category) {
  const filterTabs = document.querySelectorAll(".filter-tab")
  filterTabs.forEach((tab) => tab.classList.remove("active"))

  const targetTab = Array.from(filterTabs).find(
    (tab) => tab.dataset.filter === category || tab.textContent.toLowerCase() === category,
  )

  if (targetTab) {
    targetTab.classList.add("active")
    currentFilter = targetTab.dataset.filter
    filterProducts()
    scrollToSection("productos")
  }
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId)
  if (!product) return

  const existingItem = cart.find((item) => item.id === productId)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({
      ...product,
      quantity: 1,
    })
  }

  updateCartUI()
  showToast(`${product.name} agregado al carrito`, "success")
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId)
  updateCartUI()
  showToast("Producto eliminado del carrito", "info")
}

function updateCartQuantity(productId, quantity) {
  const item = cart.find((item) => item.id === productId)
  if (item) {
    if (quantity <= 0) {
      removeFromCart(productId)
    } else {
      item.quantity = quantity
      updateCartUI()
    }
  }
}

function updateCartUI() {
  const cartCount = document.querySelector(".cart-count")
  const cartItems = document.getElementById("cartItems")
  const cartTotal = document.getElementById("cartTotal")

  // Update cart count
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  if (cartCount) {
    cartCount.textContent = totalItems
    cartCount.style.display = totalItems > 0 ? "flex" : "none"
  }

  // Update cart items
  if (cartItems) {
    if (cart.length === 0) {
      cartItems.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Tu carrito está vacío</p>
                </div>
            `
    } else {
      cartItems.innerHTML = cart
        .map(
          (item) => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p class="cart-item-brand">${item.brand}</p>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    </div>
                    <div class="cart-item-controls">
                        <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `,
        )
        .join("")
    }
  }

  // Update cart total
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  if (cartTotal) {
    cartTotal.textContent = total.toFixed(2)
  }
}

function toggleCart() {
  const cartSidebar = document.getElementById("cartSidebar")
  if (cartSidebar) {
    cartSidebar.classList.toggle("open")
    document.body.style.overflow = cartSidebar.classList.contains("open") ? "hidden" : "auto"
  }
}

function closeCart() {
  const cartSidebar = document.getElementById("cartSidebar")
  if (cartSidebar) {
    cartSidebar.classList.remove("open")
    document.body.style.overflow = "auto"
  }
}

function toggleSearch() {
  const searchOverlay = document.getElementById("searchOverlay")
  if (searchOverlay) {
    const isVisible = searchOverlay.style.display === "flex"
    searchOverlay.style.display = isVisible ? "none" : "flex"

    if (!isVisible) {
      document.getElementById("searchInput")?.focus()
    }
  }
}

function closeSearch() {
  const searchOverlay = document.getElementById("searchOverlay")
  if (searchOverlay) {
    searchOverlay.style.display = "none"
  }
}

function toggleFavorite(productId) {
  const favoriteBtn = event.target.closest(".favorite-btn")
  favoriteBtn.classList.toggle("active")

  const product = products.find((p) => p.id === productId)
  if (product) {
    const message = favoriteBtn.classList.contains("active")
      ? `${product.name} agregado a favoritos`
      : `${product.name} eliminado de favoritos`
    showToast(message, "info")
  }
}

function showProductModal(productId) {
  const product = products.find((p) => p.id === productId)
  if (!product) return

  const modal = document.getElementById("productModal")
  const modalBody = modal.querySelector(".product-modal-body")

  modalBody.innerHTML = `
        <div class="product-modal-grid">
            <div class="product-modal-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-modal-info">
                <h2>${product.name}</h2>
                <p class="product-modal-brand">${product.brand}</p>
                <div class="product-modal-price">
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ""}
                    ${product.discount ? `<span class="discount">-${product.discount}%</span>` : ""}
                </div>
                <p class="product-description">${product.description}</p>
                
                <div class="product-options">
                    <div class="option-group">
                        <label>Color:</label>
                        <div class="color-options">
                            ${product.colors
                              .map(
                                (color) => `
                                <button class="color-option" data-color="${color}">${color}</button>
                            `,
                              )
                              .join("")}
                        </div>
                    </div>
                    
                    <div class="option-group">
                        <label>Talla:</label>
                        <div class="size-options">
                            ${product.sizes
                              .map(
                                (size) => `
                                <button class="size-option" data-size="${size}">${size}</button>
                            `,
                              )
                              .join("")}
                        </div>
                    </div>
                </div>
                
                <div class="product-modal-actions">
                    <button class="btn-primary" onclick="addToCart(${product.id}); closeModal('productModal')">
                        Agregar al Carrito
                    </button>
                    <button class="btn-secondary" onclick="toggleFavorite(${product.id})">
                        <i class="fas fa-heart"></i>
                        Favoritos
                    </button>
                </div>
            </div>
        </div>
    `

  showModal("productModal")
}

function checkout() {
  if (cart.length === 0) {
    showToast("Tu carrito está vacío", "warning")
    return
  }

  if (!currentUser) {
    showToast("Inicia sesión para continuar con la compra", "info")
    openModal("login")
    return
  }

  // Simulate checkout process
  showToast("Procesando compra...", "info")

  setTimeout(() => {
    cart = []
    updateCartUI()
    closeCart()
    showToast("¡Compra realizada exitosamente!", "success")
  }, 2000)
}

function loadMoreProducts() {
  // Simulate loading more products
  showToast("Cargando más productos...", "info")

  setTimeout(() => {
    showToast("Todos los productos han sido cargados", "info")
  }, 1000)
}

// Modal Functions
function openModal(type) {
  const modal = document.getElementById(type + "Modal")
  if (modal) {
    modal.style.display = "flex"
    modal.classList.add("show")
    document.body.style.overflow = "hidden"
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId)
  if (modal) {
    modal.classList.remove("show")
    setTimeout(() => {
      modal.style.display = "none"
      document.body.style.overflow = "auto"
    }, 300)
  }
}

function closeModalLogin() {
  closeModal("loginModal")
}

function closeModalRegister() {
  closeModal("registerModal")
}

function closeAllModals() {
  const modals = document.querySelectorAll(".modal")
  modals.forEach((modal) => {
    modal.classList.remove("show")
    setTimeout(() => {
      modal.style.display = "none"
      document.body.style.overflow = "auto"
    }, 300)
  })
}

function showModal(modalId) {
  const modal = document.getElementById(modalId)
  if (modal) {
    modal.style.display = "flex"
    modal.classList.add("show")
    document.body.style.overflow = "hidden"
  }
}

function switchModal(from, to) {
  closeModal(from + "Modal")
  setTimeout(() => {
    openModal(to)
  }, 300)
}

// Utility Functions
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId)
  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }
}

function showToast(message, type = "info") {
  const toast = document.createElement("div")
  toast.className = `message-toast ${type}`

  const icons = {
    success: "fas fa-check-circle",
    error: "fas fa-exclamation-circle",
    warning: "fas fa-exclamation-triangle",
    info: "fas fa-info-circle",
  }

  toast.innerHTML = `
        <i class="${icons[type]}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" class="message-close">
            <i class="fas fa-times"></i>
        </button>
    `

  document.body.appendChild(toast)

  setTimeout(() => {
    if (toast.parentElement) {
      toast.remove()
    }
  }, 5000)
}

function checkAuthStatus() {
  const userData = localStorage.getItem("capstyle_user")
  if (userData) {
    try {
      currentUser = JSON.parse(userData)
      updateUIForLoggedUser()
    } catch (e) {
      localStorage.removeItem("capstyle_user")
    }
  }
}

function updateUIForLoggedUser() {
  if (!currentUser) return

  const navButtons = document.querySelector(".nav-buttons")
  if (navButtons) {
    // Keep search and cart buttons, replace login/register with user dropdown
    const searchBtn = navButtons.querySelector(".search-btn")
    const cartBtn = navButtons.querySelector(".cart-btn")

    navButtons.innerHTML = ""

    if (searchBtn) navButtons.appendChild(searchBtn)
    if (cartBtn) navButtons.appendChild(cartBtn)

    const userDropdown = document.createElement("div")
    userDropdown.className = "user-dropdown"
    userDropdown.innerHTML = `
            <button class="user-menu-btn">
                <i class="fas fa-user-circle"></i>
                ${currentUser.name}
                <i class="fas fa-chevron-down"></i>
            </button>
            <div class="user-dropdown-content">
                <a href="dashboard.html">
                    <i class="fas fa-tachometer-alt"></i> Mi Cuenta
                </a>
                <a href="#" onclick="showFavorites()">
                    <i class="fas fa-heart"></i> Favoritos
                </a>
                <a href="#" onclick="logout()">
                    <i class="fas fa-sign-out-alt"></i> Cerrar Sesión
                </a>
            </div>
        `

    navButtons.appendChild(userDropdown)
  }
}

function logout() {
  currentUser = null
  localStorage.removeItem("capstyle_user")
  showToast("Sesión cerrada exitosamente", "success")

  // Restore original nav buttons
  location.reload()
}

function showFavorites() {
  showToast("Función de favoritos próximamente disponible", "info")
}

function initializeAnimations() {
  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-fade-in-up")
      }
    })
  }, observerOptions)

  // Observe elements for animation
  const animatedElements = document.querySelectorAll("[data-aos], .category-card, .product-card")
  animatedElements.forEach((el) => observer.observe(el))
}

// Add ripple effect to buttons
function createRipple(event) {
  const button = event.currentTarget
  const circle = document.createElement("span")
  const diameter = Math.max(button.clientWidth, button.clientHeight)
  const radius = diameter / 2

  circle.style.width = circle.style.height = `${diameter}px`
  circle.style.left = `${event.clientX - button.offsetLeft - radius}px`
  circle.style.top = `${event.clientY - button.offsetTop - radius}px`
  circle.classList.add("ripple")

  const ripple = button.getElementsByClassName("ripple")[0]
  if (ripple) {
    ripple.remove()
  }

  button.appendChild(circle)
}

// Add ripple effect CSS
const style = document.createElement("style")
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 600ms linear;
        background-color: rgba(255, 255, 255, 0.6);
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    button {
        position: relative;
        overflow: hidden;
    }
    
    .cart-item {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        border-bottom: 1px solid var(--border-color);
    }
    
    .cart-item:last-child {
        border-bottom: none;
    }
    
    .cart-item-image {
        width: 60px;
        height: 60px;
        object-fit: cover;
        border-radius: var(--border-radius);
    }
    
    .cart-item-info {
        flex: 1;
    }
    
    .cart-item-info h4 {
        font-size: 0.9rem;
        font-weight: 600;
        margin-bottom: 0.25rem;
        color: var(--text-dark);
    }
    
    .cart-item-brand {
        font-size: 0.8rem;
        color: var(--text-muted);
        margin-bottom: 0.25rem;
    }
    
    .cart-item-price {
        font-weight: 600;
        color: var(--primary-color);
    }
    
    .cart-item-controls {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .cart-item-controls button {
        width: 30px;
        height: 30px;
        border: 1px solid var(--border-color);
        background: var(--bg-secondary);
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: var(--transition);
    }
    
    .cart-item-controls button:hover {
        background: var(--primary-color);
        color: white;
        border-color: var(--primary-color);
    }
    
    .remove-item {
        background: var(--error-color);
        color: white;
        border: none;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: var(--transition);
    }
    
    .remove-item:hover {
        background: #dc2626;
        transform: scale(1.1);
    }
    
    .product-modal-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
        padding: 2rem;
    }
    
    .product-modal-image img {
        width: 100%;
        height: 400px;
        object-fit: cover;
        border-radius: var(--border-radius);
    }
    
    .product-modal-info h2 {
        font-size: 1.75rem;
        font-weight: 700;
        margin-bottom: 0.5rem;
        color: var(--text-dark);
    }
    
    .product-modal-brand {
        color: var(--text-muted);
        margin-bottom: 1rem;
    }
    
    .product-modal-price {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1.5rem;
    }
    
    .product-description {
        color: var(--text-light);
        line-height: 1.6;
        margin-bottom: 2rem;
    }
    
    .product-options {
        margin-bottom: 2rem;
    }
    
    .option-group {
        margin-bottom: 1.5rem;
    }
    
    .option-group label {
        display: block;
        font-weight: 600;
        margin-bottom: 0.5rem;
        color: var(--text-dark);
    }
    
    .color-options,
    .size-options {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
    }
    
    .color-option,
    .size-option {
        padding: 0.5rem 1rem;
        border: 2px solid var(--border-color);
        background: var(--bg-primary);
        border-radius: var(--border-radius);
        cursor: pointer;
        transition: var(--transition);
    }
    
    .color-option:hover,
    .size-option:hover,
    .color-option.active,
    .size-option.active {
        border-color: var(--primary-color);
        background: var(--primary-color);
        color: white;
    }
    
    .product-modal-actions {
        display: flex;
        gap: 1rem;
    }
    
    @media (max-width: 768px) {
        .product-modal-grid {
            grid-template-columns: 1fr;
            padding: 1rem;
        }
        
        .product-modal-actions {
            flex-direction: column;
        }
    }
`
document.head.appendChild(style)

// Apply ripple effect to all buttons
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", createRipple)
  })
})

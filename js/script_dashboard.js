// Global Variables
let currentUser = null
let currentTheme = "light"
let orders = []
let favorites = []

// Sample Data
const sampleOrders = [
  {
    id: "ORD-001",
    date: "2025-06-15",
    status: "delivered",
    total: 1299.0,
    items: [
      {
        name: "New Era Yankees Snapback",
        image: "/placeholder.svg?height=60&width=60",
        color: "Negro",
        size: "Ajustable",
        price: 899.0,
        quantity: 1,
      },
    ],
  },
  {
    id: "ORD-002",
    date: "2025-06-10",
    status: "shipped",
    total: 899.0,
    items: [
      {
        name: "Nike Dri-FIT Cap",
        image: "/placeholder.svg?height=60&width=60",
        color: "Negro",
        size: "L/XL",
        price: 699.0,
        quantity: 1,
      },
    ],
  },
]

const sampleFavorites = [
  {
    id: 1,
    name: "New Era Yankees",
    brand: "New Era",
    price: 899.0,
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    id: 2,
    name: "Nike Dri-FIT",
    brand: "Nike",
    price: 699.0,
    image: "/placeholder.svg?height=200&width=200",
  },
]

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
  initializeApp()
})

function initializeApp() {
  setTimeout(() => {
    hideLoadingScreen()
    initializeData()
    initializeEventListeners()
    checkAuthStatus()
    initializeAnimations()
  }, 2000)
}

function hideLoadingScreen() {
  const loadingScreen = document.getElementById("loadingScreen")
  if (loadingScreen) {
    loadingScreen.style.opacity = "0"
    setTimeout(() => {
      loadingScreen.style.display = "none"
    }, 500)
  }
}

function initializeData() {
  orders = [...sampleOrders]
  favorites = [...sampleFavorites]

  // Update user info
  const userData = localStorage.getItem("capstyle_user")
  if (userData) {
    try {
      currentUser = JSON.parse(userData)
      updateUserInfo()
    } catch (e) {
      console.error("Error parsing user data:", e)
    }
  }
}

function updateUserInfo() {
  if (!currentUser) return

  // Update user name in welcome section
  const userHighlight = document.querySelector(".user-highlight")
  const userName = document.querySelector(".user-name")

  if (userHighlight) {
    userHighlight.textContent = currentUser.name.split(" ")[0]
  }

  if (userName) {
    userName.textContent = currentUser.name
  }

  // Update profile info
  const profileItems = document.querySelectorAll(".profile-item")
  profileItems.forEach((item) => {
    const label = item.querySelector(".profile-label")
    const value = item.querySelector(".profile-value")

    if (label && value) {
      switch (label.textContent) {
        case "Email:":
          value.textContent = currentUser.email
          break
        case "Teléfono:":
          value.textContent = currentUser.phone || "+52 55 1234 5678"
          break
      }
    }
  })
}

function initializeEventListeners() {
  // Theme toggle
  const themeToggle = document.getElementById("themeToggle")
  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme)
  }

  // Mobile menu
  const hamburger = document.getElementById("hamburger")
  const navMenu = document.getElementById("navMenu")
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("active")
      hamburger.classList.toggle("active")
    })
  }

  // Navigation links
  const navLinks = document.querySelectorAll(".nav-link")
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault()
      navLinks.forEach((l) => l.classList.remove("active"))
      link.classList.add("active")

      // Show corresponding section
      const href = link.getAttribute("href")
      if (href.startsWith("#")) {
        const sectionName = href.substring(1)
        showSection(sectionName)
      }

      // Close mobile menu
      if (navMenu) navMenu.classList.remove("active")
      if (hamburger) hamburger.classList.remove("active")
    })
  })

  // Logout functionality
  const logoutBtn = document.getElementById("logoutBtn")
  if (logoutBtn) {
    logoutBtn.addEventListener("click", handleLogout)
  }

  // Order filter
  const orderFilter = document.getElementById("orderFilter")
  if (orderFilter) {
    orderFilter.addEventListener("change", filterOrders)
  }
}

function toggleTheme() {
  currentTheme = currentTheme === "light" ? "dark" : "light"
  document.documentElement.setAttribute("data-theme", currentTheme)

  const themeIcon = document.querySelector("#themeToggle i")
  if (themeIcon) {
    themeIcon.className = currentTheme === "light" ? "fas fa-moon" : "fas fa-sun"
  }

  showToast("Tema cambiado exitosamente", "success")
}

function showSection(sectionName) {
  // Hide all sections
  const sections = ["ordersSection", "favoritesSection"]
  sections.forEach((section) => {
    const element = document.getElementById(section)
    if (element) {
      element.style.display = "none"
    }
  })

  // Show main dashboard by default
  const dashboardCards = document.querySelector(".dashboard-cards")
  if (dashboardCards) {
    dashboardCards.style.display = "block"
  }

  // Show specific section if requested
  switch (sectionName) {
    case "pedidos":
      const ordersSection = document.getElementById("ordersSection")
      if (ordersSection) {
        ordersSection.style.display = "block"
        if (dashboardCards) dashboardCards.style.display = "none"
      }
      break
    case "favoritos":
      const favoritesSection = document.getElementById("favoritesSection")
      if (favoritesSection) {
        favoritesSection.style.display = "block"
        if (dashboardCards) dashboardCards.style.display = "none"
      }
      break
    case "dashboard":
    default:
      // Dashboard is shown by default
      break
  }
}

function filterOrders() {
  const filter = document.getElementById("orderFilter")?.value || "all"
  let filteredOrders = orders

  if (filter !== "all") {
    filteredOrders = orders.filter((order) => order.status === filter)
  }

  renderOrders(filteredOrders)
}

function renderOrders(ordersToRender) {
  const ordersContainer = document.querySelector(".orders-container")
  if (!ordersContainer) return

  if (ordersToRender.length === 0) {
    ordersContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-box-open"></i>
                <p>No se encontraron pedidos</p>
            </div>
        `
    return
  }

  ordersContainer.innerHTML = ordersToRender
    .map(
      (order) => `
        <div class="order-card">
            <div class="order-header">
                <div class="order-number">#${order.id}</div>
                <div class="order-date">${formatDate(order.date)}</div>
                <div class="order-status status-${order.status}">${getStatusText(order.status)}</div>
            </div>
            <div class="order-items">
                ${order.items
                  .map(
                    (item) => `
                    <div class="order-item-detail">
                        <img src="${item.image}" alt="${item.name}" class="item-img">
                        <div class="item-info">
                            <h4>${item.name}</h4>
                            <p>Color: ${item.color} | Talla: ${item.size}</p>
                            <span class="item-price">$${item.price.toFixed(2)}</span>
                        </div>
                        <div class="item-quantity">Qty: ${item.quantity}</div>
                    </div>
                `,
                  )
                  .join("")}
            </div>
            <div class="order-footer">
                <div class="order-total">Total: $${order.total.toFixed(2)}</div>
                <div class="order-actions">
                    <button class="btn-secondary" onclick="showOrderDetails('${order.id}')">Ver detalles</button>
                    <button class="btn-primary" onclick="reorderItems('${order.id}')">Comprar de nuevo</button>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString("es-MX", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })
}

function getStatusText(status) {
  const statusMap = {
    delivered: "Entregado",
    shipped: "En camino",
    pending: "Pendiente",
    cancelled: "Cancelado",
  }
  return statusMap[status] || status
}

function showOrderDetails(orderId) {
  const order = orders.find((o) => o.id === orderId)
  if (order) {
    showToast(`Detalles del pedido #${order.id} - Total: $${order.total.toFixed(2)}`, "info")
  }
}

function reorderItems(orderId) {
  const order = orders.find((o) => o.id === orderId)
  if (order) {
    showToast(`Productos del pedido #${order.id} agregados al carrito`, "success")
  }
}

function handleLogout() {
  if (confirm("¿Estás seguro de que deseas cerrar sesión?")) {
    localStorage.removeItem("capstyle_user")
    showToast("Cerrando sesión...", "info")

    setTimeout(() => {
      window.location.href = "index.html"
    }, 1500)
  }
}

function checkAuthStatus() {
  const userData = localStorage.getItem("capstyle_user")
  if (!userData) {
    // Redirect to login if not authenticated
    window.location.href = "index.html"
    return
  }

  try {
    currentUser = JSON.parse(userData)
  } catch (e) {
    localStorage.removeItem("capstyle_user")
    window.location.href = "index.html"
  }
}

function initializeAnimations() {
  // Initialize AOS if available
  const AOS = window.AOS // Declare AOS variable
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
      offset: 100,
    })
  }
}

function showToast(message, type = "info") {
  const toast = document.getElementById("toast")
  const toastMessage = document.querySelector(".toast-message")
  const toastIcon = document.querySelector(".toast-icon")

  if (!toast || !toastMessage || !toastIcon) return

  // Set message
  toastMessage.textContent = message

  // Set icon based on type
  const icons = {
    success: "fas fa-check-circle",
    error: "fas fa-exclamation-circle",
    warning: "fas fa-exclamation-triangle",
    info: "fas fa-info-circle",
  }

  toastIcon.className = `toast-icon ${icons[type]}`

  // Set toast type
  toast.className = `toast ${type}`

  // Show toast
  toast.classList.add("show")

  // Auto hide after 4 seconds
  setTimeout(() => {
    hideToast()
  }, 4000)
}

function hideToast() {
  const toast = document.getElementById("toast")
  if (toast) {
    toast.classList.remove("show")
  }
}

// Close toast when clicking close button
document.addEventListener("DOMContentLoaded", () => {
  const toastClose = document.querySelector(".toast-close")
  if (toastClose) {
    toastClose.addEventListener("click", hideToast)
  }
})

// Initialize orders and favorites on load
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    renderOrders(orders)
  }, 100)
})

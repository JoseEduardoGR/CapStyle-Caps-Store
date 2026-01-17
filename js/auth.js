// Configuración de la API
const API_BASE_URL = "http://localhost:8888/api" // Ajusta según tu configuración de MAMP

// Verificar si el backend está disponible
let backendAvailable = false

// Funciones auxiliares
function switchModal(from, to) {
  closeModal(from + "Modal")
  setTimeout(() => {
    openModal(to)
  }, 300)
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

function openModal(modalId) {
  const modal = document.getElementById(modalId + "Modal")
  if (modal) {
    modal.style.display = "flex"
    modal.classList.add("show")
    document.body.style.overflow = "hidden"
  }
}

// Verificar disponibilidad del backend
async function checkBackendAvailability() {
  try {
    const response = await fetch(`${API_BASE_URL}/login.php`, {
      method: "HEAD",
      mode: "no-cors",
    })
    backendAvailable = true
    console.log("Backend disponible")
  } catch (error) {
    backendAvailable = false
    console.log("Backend no disponible, usando modo local")
  }
}

// Clase para manejar autenticación
class AuthManager {
  constructor() {
    this.isLoggedIn = false
    this.currentUser = null
    this.checkLoginStatus()
    this.checkBackend()
  }

  async checkBackend() {
    await checkBackendAvailability()
  }

  // Verificar estado de login al cargar la página
  checkLoginStatus() {
    const userData = localStorage.getItem("capstyle_user")
    if (userData) {
      try {
        this.currentUser = JSON.parse(userData)
        this.isLoggedIn = true
        this.updateUI()
      } catch (e) {
        localStorage.removeItem("capstyle_user")
      }
    }
  }

  // Validar email
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  // Validar teléfono
  isValidPhone(phone) {
    const phoneRegex = /^[+]?[0-9\s\-()]{10,20}$/
    return phoneRegex.test(phone)
  }

  // Registro local (simulado)
  registerLocal(userData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Validaciones
        if (!userData.fullName || !userData.email || !userData.password || !userData.phone) {
          resolve({ success: false, message: "Todos los campos son obligatorios" })
          return
        }

        if (!this.isValidEmail(userData.email)) {
          resolve({ success: false, message: "Email no válido" })
          return
        }

        if (!this.isValidPhone(userData.phone)) {
          resolve({ success: false, message: "Teléfono no válido" })
          return
        }

        if (userData.password.length < 6) {
          resolve({ success: false, message: "La contraseña debe tener al menos 6 caracteres" })
          return
        }

        // Verificar si el email ya existe
        const existingUsers = JSON.parse(localStorage.getItem("capstyle_users") || "[]")
        if (existingUsers.find((user) => user.email === userData.email)) {
          resolve({ success: false, message: "Este email ya está registrado" })
          return
        }

        // Crear nuevo usuario
        const newUser = {
          id: Date.now(),
          name: userData.fullName,
          email: userData.email,
          phone: userData.phone,
          password: userData.password, // En producción esto debería estar hasheado
          createdAt: new Date().toISOString(),
        }

        // Guardar en la lista de usuarios
        existingUsers.push(newUser)
        localStorage.setItem("capstyle_users", JSON.stringify(existingUsers))

        resolve({
          success: true,
          message: "Usuario registrado exitosamente",
          user: {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            phone: newUser.phone,
          },
        })
      }, 1000)
    })
  }

  // Login local (simulado)
  loginLocal(credentials) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Validaciones
        if (!credentials.email || !credentials.password) {
          resolve({ success: false, message: "Email y contraseña son obligatorios" })
          return
        }

        if (!this.isValidEmail(credentials.email)) {
          resolve({ success: false, message: "Email no válido" })
          return
        }

        // Buscar usuario
        const existingUsers = JSON.parse(localStorage.getItem("capstyle_users") || "[]")
        const user = existingUsers.find((u) => u.email === credentials.email)

        if (!user) {
          resolve({ success: false, message: "Usuario no encontrado" })
          return
        }

        if (user.password !== credentials.password) {
          resolve({ success: false, message: "Contraseña incorrecta" })
          return
        }

        resolve({
          success: true,
          message: "Login exitoso",
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
          },
        })
      }, 1000)
    })
  }

  // Registro de usuario
  async register(userData) {
    try {
      let result

      if (backendAvailable) {
        // Intentar con backend
        try {
          const response = await fetch(`${API_BASE_URL}/register.php`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(userData),
          })

          // Verificar si la respuesta es JSON válido
          const contentType = response.headers.get("content-type")
          if (contentType && contentType.indexOf("application/json") !== -1) {
            result = await response.json()
          } else {
            throw new Error("Respuesta no es JSON válido")
          }
        } catch (error) {
          console.log("Error con backend, usando modo local:", error)
          backendAvailable = false
          result = await this.registerLocal(userData)
        }
      } else {
        // Usar modo local
        result = await this.registerLocal(userData)
      }

      if (result.success) {
        this.showMessage("¡Registro exitoso! Ya puedes iniciar sesión.", "success")
        setTimeout(() => {
          switchModal("register", "login")
        }, 1500)
      } else {
        this.showMessage(result.message, "error")
      }

      return result
    } catch (error) {
      console.error("Error en registro:", error)
      this.showMessage("Error interno. Intenta nuevamente.", "error")
      return { success: false, message: "Error interno" }
    }
  }

  // Login de usuario
  async login(credentials) {
    try {
      let result

      if (backendAvailable) {
        // Intentar con backend
        try {
          const response = await fetch(`${API_BASE_URL}/login.php`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(credentials),
          })

          // Verificar si la respuesta es JSON válido
          const contentType = response.headers.get("content-type")
          if (contentType && contentType.indexOf("application/json") !== -1) {
            result = await response.json()
          } else {
            throw new Error("Respuesta no es JSON válido")
          }
        } catch (error) {
          console.log("Error con backend, usando modo local:", error)
          backendAvailable = false
          result = await this.loginLocal(credentials)
        }
      } else {
        // Usar modo local
        result = await this.loginLocal(credentials)
      }

      if (result.success) {
        this.currentUser = result.user
        this.isLoggedIn = true

        // Guardar datos del usuario en localStorage
        localStorage.setItem("capstyle_user", JSON.stringify(result.user))

        this.showMessage(`¡Bienvenido, ${result.user.name}!`, "success")
        this.updateUI()
        closeModal("loginModal")
      } else {
        this.showMessage(result.message, "error")
      }

      return result
    } catch (error) {
      console.error("Error en login:", error)
      this.showMessage("Error interno. Intenta nuevamente.", "error")
      return { success: false, message: "Error interno" }
    }
  }

  // Logout de usuario
  async logout() {
    try {
      if (backendAvailable) {
        await fetch(`${API_BASE_URL}/logout.php`, {
          method: "POST",
        })
      }

      this.currentUser = null
      this.isLoggedIn = false
      localStorage.removeItem("capstyle_user")

      this.showMessage("Sesión cerrada exitosamente", "success")
      this.updateUI()
    } catch (error) {
      console.error("Error en logout:", error)
      // Continuar con logout local aunque falle el backend
      this.currentUser = null
      this.isLoggedIn = false
      localStorage.removeItem("capstyle_user")
      this.showMessage("Sesión cerrada exitosamente", "success")
      this.updateUI()
    }
  }

  // Actualizar interfaz según estado de login
  updateUI() {
    const navButtons = document.querySelector(".nav-buttons")
    if (!navButtons) return

    if (this.isLoggedIn && this.currentUser) {
      // Mantener botones de búsqueda y carrito, reemplazar login/register con dropdown de usuario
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
                    ${this.currentUser.name}
                    <i class="fas fa-chevron-down"></i>
                </button>
                <div class="user-dropdown-content">
                    <a href="dashboard.html">
                        <i class="fas fa-tachometer-alt"></i> Mi Cuenta
                    </a>
                    <a href="#" onclick="authManager.showFavorites()">
                        <i class="fas fa-heart"></i> Favoritos
                    </a>
                    <a href="#" onclick="authManager.logout()">
                        <i class="fas fa-sign-out-alt"></i> Cerrar Sesión
                    </a>
                </div>
            `

      navButtons.appendChild(userDropdown)

      // Actualizar hero section para usuarios logueados
      this.updateHeroForLoggedUser()
    } else {
      // Restaurar botones originales
      const searchBtn = navButtons.querySelector(".search-btn")
      const cartBtn = navButtons.querySelector(".cart-btn")

      navButtons.innerHTML = ""

      if (searchBtn) navButtons.appendChild(searchBtn)
      if (cartBtn) navButtons.appendChild(cartBtn)

      navButtons.insertAdjacentHTML(
        "beforeend",
        `
                <button class="btn-login" onclick="openModal('login')">
                    <i class="fas fa-user"></i>
                    Iniciar Sesión
                </button>
                <button class="btn-register" onclick="openModal('register')">
                    Registrarse
                </button>
            `,
      )
    }
  }

  // Actualizar hero section para usuarios logueados
  updateHeroForLoggedUser() {
    const heroTitle = document.querySelector(".hero-title")
    const heroDescription = document.querySelector(".hero-description")
    const heroButtons = document.querySelector(".hero-buttons")

    if (heroTitle && this.currentUser) {
      heroTitle.innerHTML = `
                ¡Hola, ${this.currentUser.name.split(" ")[0]}!
                <span class="highlight">Encuentra tu estilo</span>
            `

      if (heroDescription) {
        heroDescription.textContent =
          "Descubre nuestra colección exclusiva personalizada para ti. Tenemos las mejores ofertas y novedades."
      }

      if (heroButtons) {
        heroButtons.innerHTML = `
                    <button class="btn-primary" onclick="scrollToSection('productos')">
                        Ver Colección
                        <i class="fas fa-arrow-right"></i>
                    </button>
                    <button class="btn-secondary" onclick="window.location.href='dashboard.html'">
                        <i class="fas fa-user"></i>
                        Mi Cuenta
                    </button>
                `
      }
    }
  }

  // Mostrar favoritos (placeholder)
  showFavorites() {
    this.showMessage("Función de favoritos próximamente disponible", "info")
  }

  // Mostrar dashboard
  showDashboard() {
    window.location.href = "dashboard.html"
  }

  // Mostrar mensajes
  showMessage(message, type = "info") {
    // Crear elemento de mensaje
    const messageDiv = document.createElement("div")
    messageDiv.className = `message-toast ${type}`
    messageDiv.innerHTML = `
            <i class="fas fa-${type === "success" ? "check-circle" : type === "error" ? "exclamation-circle" : "info-circle"}"></i>
            <span>${message}</span>
            <button onclick="this.parentElement.remove()" class="message-close">
                <i class="fas fa-times"></i>
            </button>
        `

    // Agregar al DOM
    document.body.appendChild(messageDiv)

    // Auto-remover después de 5 segundos
    setTimeout(() => {
      if (messageDiv.parentElement) {
        messageDiv.remove()
      }
    }, 5000)
  }

  // Crear usuario de demostración
  createDemoUser() {
    const demoUser = {
      id: 1,
      name: "Usuario Demo",
      email: "demo@capstyle.com",
      phone: "+52 55 1234 5678",
      password: "demo123",
      createdAt: new Date().toISOString(),
    }

    const existingUsers = JSON.parse(localStorage.getItem("capstyle_users") || "[]")
    if (!existingUsers.find((user) => user.email === demoUser.email)) {
      existingUsers.push(demoUser)
      localStorage.setItem("capstyle_users", JSON.stringify(existingUsers))
      console.log("Usuario demo creado: demo@capstyle.com / demo123")
    }
  }
}

// Inicializar AuthManager
const authManager = new AuthManager()

// Crear usuario demo al cargar
authManager.createDemoUser()

// Actualizar los event listeners de los formularios
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.querySelector("#loginModal .modal-form")
  const registerForm = document.querySelector("#registerModal .modal-form")

  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault()

      const email = document.getElementById("email").value
      const password = document.getElementById("password").value

      const submitBtn = loginForm.querySelector('button[type="submit"]')
      const originalText = submitBtn.textContent

      // Mostrar loading
      submitBtn.textContent = "Iniciando sesión..."
      submitBtn.disabled = true
      submitBtn.classList.add("loading")

      try {
        await authManager.login({ email, password })
      } catch (error) {
        console.error("Error en login:", error)
        authManager.showMessage("Error al iniciar sesión", "error")
      } finally {
        // Restaurar botón
        submitBtn.textContent = originalText
        submitBtn.disabled = false
        submitBtn.classList.remove("loading")
      }
    })
  }

  if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault()

      const fullName = document.getElementById("fullName").value
      const email = document.getElementById("regEmail").value
      const password = document.getElementById("regPassword").value
      const phone = document.getElementById("phone").value

      const submitBtn = registerForm.querySelector('button[type="submit"]')
      const originalText = submitBtn.textContent

      // Mostrar loading
      submitBtn.textContent = "Registrando..."
      submitBtn.disabled = true
      submitBtn.classList.add("loading")

      try {
        await authManager.register({
          fullName,
          email,
          password,
          phone,
        })
      } catch (error) {
        console.error("Error en registro:", error)
        authManager.showMessage("Error al registrar usuario", "error")
      } finally {
        // Restaurar botón
        submitBtn.textContent = originalText
        submitBtn.disabled = false
        submitBtn.classList.remove("loading")
      }
    })
  }
})

// Hacer las funciones globales para compatibilidad
window.openModal = openModal
window.closeModal = closeModal
window.switchModal = switchModal
window.authManager = authManager

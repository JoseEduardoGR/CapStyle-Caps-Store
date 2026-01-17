# Configuración de CapStyle - Tienda de Gorras

## Requisitos Previos
- MAMP instalado y funcionando
- PHP 7.4 o superior
- MySQL 5.7 o superior

## Pasos de Instalación

### 1. Configurar MAMP
1. Inicia MAMP
2. Asegúrate de que Apache y MySQL estén ejecutándose
3. El puerto por defecto de Apache debe ser 8888
4. El puerto por defecto de MySQL debe ser 3306

### 2. Crear la Base de Datos
1. Abre phpMyAdmin en: http://localhost:8888/phpMyAdmin/
2. Crea una nueva base de datos llamada `capstyle_store`
3. Ejecuta el script SQL que se encuentra en `scripts/create_database.sql`

### 3. Configurar los Archivos
1. Coloca todos los archivos en la carpeta `htdocs` de MAMP
2. La estructura debe ser:
\`\`\`
htdocs/capstyle/
├── index.html
├── dashboard.html
├── css/
│   ├── styles.css
│   └── auth-styles.css
├── js/
│   ├── script.js
│   ├── auth.js
│   └── script_dashboard.js
├── config/
│   └── database.php
├── classes/
│   └── User.php
├── api/
│   ├── register.php
│   ├── login.php
│   └── logout.php
├── scripts/
│   └── create_database.sql
├── assets/
│   └── [archivos de imágenes]
└── logs/ (se crea automáticamente)
\`\`\`

### 4. Verificar la Configuración
1. Abre http://localhost:8888/capstyle/
2. Intenta registrar un nuevo usuario
3. Intenta iniciar sesión

### 5. Usuario de Prueba
- Email: admin@capstyle.com
- Contraseña: admin123

## Características Implementadas

### Frontend
- **Diseño Responsivo**: Adaptable a todos los dispositivos
- **Interfaz Moderna**: UI/UX optimizada con animaciones suaves
- **Carrito de Compras**: Funcionalidad completa de e-commerce
- **Búsqueda y Filtros**: Sistema de filtrado por categorías
- **Autenticación**: Sistema de login y registro
- **Dashboard de Usuario**: Panel personalizado para cada usuario

### Backend
- **Base de Datos Completa**: Tablas para usuarios, productos, pedidos, etc.
- **API RESTful**: Endpoints para autenticación y gestión
- **Seguridad**: Contraseñas hasheadas y validación de datos
- **Gestión de Sesiones**: Sistema seguro de sesiones PHP

### Productos y Categorías
- **Snapback**: Gorras ajustables urbanas
- **Fitted**: Gorras con ajuste perfecto
- **Trucker**: Gorras estilo camionero
- **Beanie**: Gorros de invierno

### Marcas Incluidas
- New Era
- Nike
- Adidas
- Supreme
- Mitchell & Ness
- 47 Brand

## Funcionalidades de la Tienda

### Para Usuarios
- Navegación por categorías y marcas
- Búsqueda de productos
- Carrito de compras persistente
- Lista de favoritos
- Historial de pedidos
- Perfil de usuario editable

### Para Administradores
- Gestión de productos
- Gestión de pedidos
- Gestión de usuarios
- Reportes de ventas

## Características de Seguridad

### Contraseñas
- Hasheadas con `password_hash()` usando PASSWORD_DEFAULT
- Verificación con `password_verify()`
- Mínimo 6 caracteres requeridos

### Validación de Datos
- Sanitización de entradas con `htmlspecialchars()`
- Validación de email con `filter_var()`
- Validación de teléfono con expresiones regulares
- Prevención de SQL injection con prepared statements

### Sesiones
- Manejo seguro de sesiones PHP
- Datos del usuario almacenados en localStorage (frontend)
- Logout completo que destruye la sesión

### Base de Datos
- Conexión PDO con manejo de errores
- Índices en campos importantes
- Campos de auditoría (created_at, updated_at, last_login)
- Campo is_active para soft delete
- Relaciones entre tablas con foreign keys

## Solución de Problemas

### Error de Conexión
- Verifica que MAMP esté ejecutándose
- Confirma los puertos en config/database.php
- Revisa los logs en la carpeta logs/

### Error 404 en API
- Verifica que los archivos estén en la carpeta correcta
- Confirma que Apache esté ejecutándose
- Revisa la URL base en js/auth.js

### Error de Base de Datos
- Confirma que la base de datos `capstyle_store` existe
- Verifica que el script SQL se ejecutó correctamente
- Revisa las credenciales en config/database.php

### Problemas de Permisos
- Asegúrate de que la carpeta logs/ tenga permisos de escritura
- Verifica que PHP pueda escribir archivos de sesión

## Próximas Funcionalidades

### En Desarrollo
- Sistema de pagos (PayPal, Stripe)
- Notificaciones por email
- Sistema de reviews y calificaciones
- Programa de lealtad
- Chat en vivo
- Integración con redes sociales

### Mejoras Planificadas
- PWA (Progressive Web App)
- Notificaciones push
- Modo offline
- Optimización SEO
- Analytics avanzados
- A/B Testing

## Soporte Técnico

Para soporte técnico o reportar bugs:
- Email: soporte@capstyle.com
- Documentación: Revisa este archivo
- Logs: Consulta la carpeta logs/ para errores detallados

## Licencia

Este proyecto es propiedad de CapStyle. Todos los derechos reservados.

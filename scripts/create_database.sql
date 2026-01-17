-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS capstyle_store CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Usar la base de datos
USE capstyle_store;

-- Crear tabla de usuarios
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    last_login TIMESTAMP NULL,
    INDEX idx_email (email),
    INDEX idx_created_at (created_at)
);

-- Crear tabla de categorías
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    slug VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,
    image VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear tabla de marcas
CREATE TABLE IF NOT EXISTS brands (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    slug VARCHAR(50) NOT NULL UNIQUE,
    logo VARCHAR(255),
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear tabla de productos
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    original_price DECIMAL(10,2),
    discount_percentage INT DEFAULT 0,
    category_id INT,
    brand_id INT,
    sku VARCHAR(50) UNIQUE,
    stock_quantity INT DEFAULT 0,
    colors JSON,
    sizes JSON,
    images JSON,
    is_featured BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id),
    FOREIGN KEY (brand_id) REFERENCES brands(id),
    INDEX idx_category (category_id),
    INDEX idx_brand (brand_id),
    INDEX idx_featured (is_featured),
    INDEX idx_active (is_active)
);

-- Crear tabla de carrito de compras
CREATE TABLE IF NOT EXISTS cart (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    selected_color VARCHAR(50),
    selected_size VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    UNIQUE KEY unique_cart_item (user_id, product_id, selected_color, selected_size)
);

-- Crear tabla de pedidos
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_number VARCHAR(20) NOT NULL UNIQUE,
    user_id INT NOT NULL,
    status ENUM('pending', 'confirmed', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
    subtotal DECIMAL(10,2) NOT NULL,
    tax DECIMAL(10,2) DEFAULT 0,
    shipping DECIMAL(10,2) DEFAULT 0,
    total DECIMAL(10,2) NOT NULL,
    shipping_address JSON,
    billing_address JSON,
    payment_method VARCHAR(50),
    payment_status ENUM('pending', 'paid', 'failed', 'refunded') DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    INDEX idx_user (user_id),
    INDEX idx_status (status),
    INDEX idx_order_number (order_number)
);

-- Crear tabla de items de pedidos
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    product_name VARCHAR(100) NOT NULL,
    product_sku VARCHAR(50),
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    selected_color VARCHAR(50),
    selected_size VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- Crear tabla de favoritos
CREATE TABLE IF NOT EXISTS favorites (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    UNIQUE KEY unique_favorite (user_id, product_id)
);

-- Insertar categorías iniciales
INSERT INTO categories (name, slug, description) VALUES 
('Snapback', 'snapback', 'Gorras ajustables con estilo urbano'),
('Fitted', 'fitted', 'Gorras con ajuste perfecto'),
('Trucker', 'trucker', 'Gorras estilo camionero con malla'),
('Beanie', 'beanie', 'Gorros de invierno');

-- Insertar marcas iniciales
INSERT INTO brands (name, slug, description) VALUES 
('New Era', 'new-era', 'Marca líder en gorras deportivas'),
('Nike', 'nike', 'Marca deportiva internacional'),
('Adidas', 'adidas', 'Marca alemana de artículos deportivos'),
('Supreme', 'supreme', 'Marca de streetwear premium'),
('Mitchell & Ness', 'mitchell-ness', 'Marca vintage de artículos deportivos'),
('47 Brand', '47-brand', 'Marca americana de gorras deportivas');

-- Insertar productos de ejemplo
INSERT INTO products (name, slug, description, price, original_price, discount_percentage, category_id, brand_id, sku, stock_quantity, colors, sizes, is_featured) VALUES 
('New Era Yankees Snapback', 'new-era-yankees-snapback', 'Gorra snapback oficial de los New York Yankees con bordado de alta calidad.', 899.00, 1199.00, 25, 1, 1, 'NYY-SNAP-001', 50, '["Negro", "Azul", "Gris"]', '["Ajustable"]', TRUE),
('Nike Dri-FIT Cap', 'nike-dri-fit-cap', 'Gorra deportiva con tecnología Dri-FIT para máximo rendimiento.', 699.00, NULL, 0, 2, 2, 'NIKE-FIT-001', 30, '["Negro", "Blanco", "Rojo"]', '["S/M", "L/XL"]', TRUE),
('Adidas Trefoil Trucker', 'adidas-trefoil-trucker', 'Gorra trucker clásica con logo Trefoil bordado.', 549.00, NULL, 0, 3, 3, 'ADI-TRU-001', 25, '["Negro", "Blanco"]', '["Ajustable"]', TRUE),
('Supreme Box Logo Beanie', 'supreme-box-logo-beanie', 'Gorro de invierno con el icónico logo Box de Supreme.', 1299.00, NULL, 0, 4, 4, 'SUP-BEA-001', 15, '["Negro", "Rojo", "Gris"]', '["One Size"]', TRUE),
('Mitchell & Ness Lakers', 'mitchell-ness-lakers', 'Gorra vintage de los Lakers con diseño retro auténtico.', 1099.00, NULL, 0, 1, 5, 'MN-LAK-001', 20, '["Morado", "Amarillo"]', '["Ajustable"]', FALSE),
('47 Brand Red Sox', '47-brand-red-sox', 'Gorra fitted oficial de los Boston Red Sox.', 799.00, NULL, 0, 2, 6, '47-BOS-001', 35, '["Azul", "Rojo"]', '["7 1/4", "7 1/2", "7 5/8"]', FALSE);

-- Insertar un usuario de prueba (contraseña: admin123)
INSERT INTO users (full_name, email, phone, password_hash) VALUES 
('Administrador CapStyle', 'admin@capstyle.com', '+52 55 1234 5678', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');

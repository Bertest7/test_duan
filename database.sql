-- ============================================================
-- E-COMMERCE DATABASE - MySQL
-- File: database.sql
-- Mô tả: Tạo database và tất cả tables cho project E-Shop
-- Lưu ý: Chạy file này trong MySQL Workbench, DataGrip,
--         hoặc command line: mysql -u root -p < database.sql
-- ============================================================

-- 1. Tạo database
CREATE DATABASE IF NOT EXISTS ecommerce_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE ecommerce_db;

-- ============================================================
-- 2. BẢNG DJANGO CORE (cần thiết cho Django hoạt động)
-- ============================================================

-- Bảng django_migrations - theo dõi các migration đã chạy
CREATE TABLE IF NOT EXISTS django_migrations (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    app         VARCHAR(255) NOT NULL,
    name        VARCHAR(255) NOT NULL,
    applied     DATETIME(6) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng django_content_type - quản lý loại nội dung
CREATE TABLE IF NOT EXISTS django_content_type (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    app_label   VARCHAR(100) NOT NULL,
    model       VARCHAR(100) NOT NULL,
    UNIQUE KEY unique_app_model (app_label, model)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng auth_permission - quyền hạn
CREATE TABLE IF NOT EXISTS auth_permission (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    name            VARCHAR(255) NOT NULL,
    content_type_id INT NOT NULL,
    codename        VARCHAR(100) NOT NULL,
    UNIQUE KEY unique_content_codename (content_type_id, codename),
    CONSTRAINT fk_permission_content_type 
        FOREIGN KEY (content_type_id) REFERENCES django_content_type(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng auth_group - nhóm người dùng
CREATE TABLE IF NOT EXISTS auth_group (
    id   INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng auth_group_permissions - quyền hạn của nhóm
CREATE TABLE IF NOT EXISTS auth_group_permissions (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    group_id        INT NOT NULL,
    permission_id   INT NOT NULL,
    UNIQUE KEY unique_group_permission (group_id, permission_id),
    CONSTRAINT fk_group_perm_group 
        FOREIGN KEY (group_id) REFERENCES auth_group(id),
    CONSTRAINT fk_group_perm_permission 
        FOREIGN KEY (permission_id) REFERENCES auth_permission(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng auth_user - người dùng
CREATE TABLE IF NOT EXISTS auth_user (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    password     VARCHAR(128) NOT NULL,
    last_login   DATETIME(6) NULL,
    is_superuser TINYINT(1) NOT NULL DEFAULT 0,
    username     VARCHAR(150) NOT NULL UNIQUE,
    first_name   VARCHAR(150) NOT NULL DEFAULT '',
    last_name    VARCHAR(150) NOT NULL DEFAULT '',
    email        VARCHAR(254) NOT NULL DEFAULT '',
    is_staff     TINYINT(1) NOT NULL DEFAULT 0,
    is_active    TINYINT(1) NOT NULL DEFAULT 1,
    date_joined  DATETIME(6) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng auth_user_groups - nhóm của người dùng
CREATE TABLE IF NOT EXISTS auth_user_groups (
    id       BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id  INT NOT NULL,
    group_id INT NOT NULL,
    UNIQUE KEY unique_user_group (user_id, group_id),
    CONSTRAINT fk_user_groups_user 
        FOREIGN KEY (user_id) REFERENCES auth_user(id),
    CONSTRAINT fk_user_groups_group 
        FOREIGN KEY (group_id) REFERENCES auth_group(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng auth_user_user_permissions - quyền hạn riêng của người dùng
CREATE TABLE IF NOT EXISTS auth_user_user_permissions (
    id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id       INT NOT NULL,
    permission_id INT NOT NULL,
    UNIQUE KEY unique_user_permission (user_id, permission_id),
    CONSTRAINT fk_user_perm_user 
        FOREIGN KEY (user_id) REFERENCES auth_user(id),
    CONSTRAINT fk_user_perm_permission 
        FOREIGN KEY (permission_id) REFERENCES auth_permission(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng django_session - phiên đăng nhập
CREATE TABLE IF NOT EXISTS django_session (
    session_key  VARCHAR(40) NOT NULL PRIMARY KEY,
    session_data LONGTEXT NOT NULL,
    expire_date  DATETIME(6) NOT NULL,
    KEY idx_session_expire (expire_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng django_admin_log - log hoạt động admin
CREATE TABLE IF NOT EXISTS django_admin_log (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    action_time     DATETIME(6) NOT NULL,
    object_id       LONGTEXT NULL,
    object_repr     VARCHAR(200) NOT NULL,
    action_flag     SMALLINT UNSIGNED NOT NULL,
    change_message  LONGTEXT NOT NULL,
    content_type_id INT NULL,
    user_id         INT NOT NULL,
    CONSTRAINT fk_admin_log_content_type 
        FOREIGN KEY (content_type_id) REFERENCES django_content_type(id),
    CONSTRAINT fk_admin_log_user 
        FOREIGN KEY (user_id) REFERENCES auth_user(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 3. BẢNG ỨNG DỤNG E-COMMERCE (api app)
-- ============================================================

-- Bảng api_category - Danh mục sản phẩm
CREATE TABLE IF NOT EXISTS api_category (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(255) NOT NULL,
    slug        VARCHAR(50) NOT NULL UNIQUE,
    description LONGTEXT NULL,
    KEY idx_category_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng api_product - Sản phẩm
CREATE TABLE IF NOT EXISTS api_product (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(255) NOT NULL,
    slug        VARCHAR(50) NOT NULL UNIQUE,
    description LONGTEXT NULL,
    price       DECIMAL(10, 2) NOT NULL,
    stock       INT NOT NULL DEFAULT 0,
    image       VARCHAR(200) NULL,
    created_at  DATETIME(6) NOT NULL,
    updated_at  DATETIME(6) NOT NULL,
    category_id BIGINT NOT NULL,
    KEY idx_product_slug (slug),
    KEY idx_product_category (category_id),
    KEY idx_product_created (created_at),
    CONSTRAINT fk_product_category 
        FOREIGN KEY (category_id) REFERENCES api_category(id)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng api_order - Đơn hàng
CREATE TABLE IF NOT EXISTS api_order (
    id               BIGINT AUTO_INCREMENT PRIMARY KEY,
    status           VARCHAR(20) NOT NULL DEFAULT 'Pending',
    total_price      DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    shipping_address LONGTEXT NULL,
    created_at       DATETIME(6) NOT NULL,
    user_id          INT NOT NULL,
    KEY idx_order_user (user_id),
    KEY idx_order_status (status),
    KEY idx_order_created (created_at),
    CONSTRAINT fk_order_user 
        FOREIGN KEY (user_id) REFERENCES auth_user(id)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng api_orderitem - Chi tiết đơn hàng
CREATE TABLE IF NOT EXISTS api_orderitem (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    quantity    INT UNSIGNED NOT NULL DEFAULT 1,
    price       DECIMAL(10, 2) NOT NULL,
    order_id    BIGINT NOT NULL,
    product_id  BIGINT NOT NULL,
    KEY idx_orderitem_order (order_id),
    KEY idx_orderitem_product (product_id),
    CONSTRAINT fk_orderitem_order 
        FOREIGN KEY (order_id) REFERENCES api_order(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_orderitem_product 
        FOREIGN KEY (product_id) REFERENCES api_product(id)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 4. BẢNG JWT TOKEN (Simple JWT)
-- ============================================================

CREATE TABLE IF NOT EXISTS token_blacklist_outstandingtoken (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    token       LONGTEXT NOT NULL,
    created_at  DATETIME(6) NULL,
    expires_at  DATETIME(6) NOT NULL,
    user_id     INT NULL,
    jti         VARCHAR(255) NOT NULL UNIQUE,
    CONSTRAINT fk_outstanding_token_user 
        FOREIGN KEY (user_id) REFERENCES auth_user(id)
        ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS token_blacklist_blacklistedtoken (
    id       BIGINT AUTO_INCREMENT PRIMARY KEY,
    blacklisted_at DATETIME(6) NOT NULL,
    token_id BIGINT NOT NULL UNIQUE,
    CONSTRAINT fk_blacklisted_token 
        FOREIGN KEY (token_id) REFERENCES token_blacklist_outstandingtoken(id)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 5. DỮ LIỆU MẪU (Sample Data)
-- ============================================================

-- 5.1 Tạo tài khoản admin (password: admin123)
-- Lưu ý: Password được hash bằng PBKDF2 của Django
-- Bạn nên dùng: python manage.py createsuperuser thay vì INSERT trực tiếp
-- Dòng dưới đây chỉ mang tính tham khảo, KHÔNG nên chạy trực tiếp

-- INSERT INTO auth_user (password, is_superuser, username, first_name, last_name, email, is_staff, is_active, date_joined)
-- VALUES ('pbkdf2_sha256$...hashed_password...', 1, 'admin', 'Admin', '', 'admin@eshop.vn', 1, 1, NOW(6));

-- 5.2 Danh mục sản phẩm
INSERT INTO api_category (name, slug, description) VALUES
('Điện thoại di động', 'dien-thoai-di-dong', 'Các dòng smartphone mới nhất từ Apple, Samsung, Xiaomi'),
('Máy tính xách tay', 'may-tinh-xach-tay', 'Laptop phục vụ công việc, học tập và chơi game'),
('Phụ kiện công nghệ', 'phu-kien-cong-nghe', 'Tai nghe, cáp sạc, ốp lưng, bàn phím, chuột'),
('Máy tính bảng', 'may-tinh-bang', 'iPad, Samsung Galaxy Tab và các tablet khác'),
('Đồng hồ thông minh', 'dong-ho-thong-minh', 'Apple Watch, Galaxy Watch, Garmin');

-- 5.3 Sản phẩm
INSERT INTO api_product (category_id, name, slug, description, price, stock, image, created_at, updated_at) VALUES
-- Điện thoại
(1, 'iPhone 15 Pro Max 256GB', 'iphone-15-pro-max', 
    'Điện thoại cao cấp của Apple với chip A17 Pro siêu mạnh, camera 48MP, khung titan.', 
    29000000.00, 50, 
    'https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-blue-thumbnew-600x600.jpg', 
    NOW(6), NOW(6)),

(1, 'Samsung Galaxy S24 Ultra', 'samsung-s24-ultra', 
    'Samsung AI Phone với bút S-Pen tiện dụng, màn hình Dynamic AMOLED 2X 6.8 inch.', 
    31000000.00, 30, 
    'https://cdn.tgdd.vn/Products/Images/42/307174/samsung-galaxy-s24-ultra-grey-thumb-600x600.jpg', 
    NOW(6), NOW(6)),

(1, 'Xiaomi 14 Ultra', 'xiaomi-14-ultra', 
    'Camera Leica chuyên nghiệp, Snapdragon 8 Gen 3, sạc nhanh 90W.', 
    23990000.00, 25, 
    'https://cdn.tgdd.vn/Products/Images/42/320736/xiaomi-14-ultra-black-thumb-600x600.jpg', 
    NOW(6), NOW(6)),

-- Laptop
(2, 'MacBook Air M3 2024', 'macbook-air-m3', 
    'Laptop mỏng nhẹ, pin trâu và hiệu năng ấn tượng với chip Apple M3.', 
    27990000.00, 20, 
    'https://cdn.tgdd.vn/Products/Images/44/322610/macbook-air-13-inch-m3-16gb-512gb-midnigh-thumb-600x600.jpg', 
    NOW(6), NOW(6)),

(2, 'ASUS ROG Strix G16', 'asus-rog-strix-g16', 
    'Laptop gaming mạnh mẽ với RTX 4060, màn hình 165Hz, Intel Core i7-13650HX.', 
    32990000.00, 15, 
    'https://cdn.tgdd.vn/Products/Images/44/321500/asus-rog-strix-g16-thumb-600x600.jpg', 
    NOW(6), NOW(6)),

-- Phụ kiện
(3, 'Tai nghe AirPods Pro 2', 'airpods-pro-2', 
    'Chống ồn chủ động xuất sắc, âm thanh vượt trội, chip H2.', 
    5900000.00, 100, 
    'https://cdn.tgdd.vn/Products/Images/54/289773/airpods-pro-2-thumb-600x600.jpg', 
    NOW(6), NOW(6)),

(3, 'Sạc nhanh Apple 20W USB-C', 'sac-nhanh-apple-20w', 
    'Bộ sạc chính hãng Apple 20W, hỗ trợ sạc nhanh cho iPhone và iPad.', 
    490000.00, 200, 
    'https://cdn.tgdd.vn/Products/Images/57/230621/adapter-sac-20w-apple-mhje3za-a-thumb-600x600.jpg', 
    NOW(6), NOW(6)),

-- Máy tính bảng
(4, 'iPad Air M2 2024', 'ipad-air-m2-2024', 
    'Màn hình Liquid Retina 11 inch, chip M2, hỗ trợ Apple Pencil Pro.', 
    16990000.00, 35, 
    'https://cdn.tgdd.vn/Products/Images/522/318365/ipad-air-m2-11-inch-wifi-blue-thumb-600x600.jpg', 
    NOW(6), NOW(6)),

-- Đồng hồ thông minh
(5, 'Apple Watch Series 9', 'apple-watch-series-9', 
    'Chip S9 SiP, màn hình sáng hơn, cử chỉ Double Tap mới.', 
    10990000.00, 40, 
    'https://cdn.tgdd.vn/Products/Images/7077/316075/apple-watch-s9-gps-41mm-vien-nhom-day-the-thao-thumb-600x600.jpg', 
    NOW(6), NOW(6));

-- ============================================================
-- 6. KIỂM TRA DỮ LIỆU
-- ============================================================

-- Bôi đen và chạy các dòng dưới đây trong DataGrip/MySQL Workbench
-- để xem dữ liệu vừa thêm:

-- SELECT * FROM api_category;
-- SELECT p.id, p.name, c.name AS category, p.price, p.stock 
--   FROM api_product p 
--   JOIN api_category c ON p.category_id = c.id;

-- ============================================================
-- LƯU Ý QUAN TRỌNG:
-- Trong thực tế, bạn nên dùng Django migrations để tạo tables:
--   cd backend
--   python manage.py makemigrations
--   python manage.py migrate
--   python manage.py createsuperuser
--
-- File SQL này dùng để tham khảo cấu trúc hoặc khởi tạo
-- database trống khi chưa cài Django.
-- ============================================================

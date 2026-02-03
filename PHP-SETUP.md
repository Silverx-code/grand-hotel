# PHP Backend Setup Guide

## ✅ What Changed

Your hotel booking system now uses **PHP** instead of Node.js:
- ❌ Removed: Express.js, Node.js server
- ✅ Added: PHP 8.x backend with MySQL
- ✅ All API endpoints converted to PHP files
- ✅ Frontend JavaScript updated to call PHP endpoints

---

## 📋 Requirements

- **PHP 8.0+** (PHP 8.1 or 8.2 recommended)
- **MySQL 5.7+** or **MariaDB**
- **Apache** or **Nginx** web server (with PHP support)
- **XAMPP** / **WAMP** / **MAMP** (easiest for local development)

---

## 🚀 Quick Start (XAMPP - Recommended for Windows)

### Step 1: Install XAMPP

1. Download from https://www.apachefriends.org/
2. Install to `C:\xampp`
3. Run XAMPP Control Panel
4. Start **Apache** and **MySQL**

### Step 2: Setup Project

1. Copy the entire project folder to:
   ```
   C:\xampp\htdocs\grand-hotel-booking
   ```

2. Your folder structure should be:
   ```
   C:\xampp\htdocs\grand-hotel-booking\
   ├── api/
   │   ├── config.php
   │   ├── auth/
   │   │   ├── register.php
   │   │   ├── login.php
   │   │   ├── admin-login.php
   │   │   └── me.php
   │   ├── bookings/
   │   │   ├── create.php
   │   │   ├── my-bookings.php
   │   │   ├── cancel.php
   │   │   ├── delete.php
   │   │   └── all-history.php
   │   ├── rooms/
   │   │   ├── search.php
   │   │   └── inventory.php
   │   └── admin/
   │       ├── dashboard-stats.php
   │       ├── all-bookings.php
   │       ├── all-rooms.php
   │       ├── all-users.php
   │       ├── user-bookings.php
   │       ├── cancel-booking.php
   │       └── delete-booking.php
   ├── images/
   ├── login.html
   ├── index.html
   ├── admin.html
   ├── admin-dashboard.html
   ├── script-api.js
   ├── styles.css
   └── schema.sql
   ```

### Step 3: Setup Database

1. Open http://localhost/phpmyadmin
2. Click "SQL" tab
3. Paste the entire contents of `schema.sql`
4. Click "Go"
5. Database `hotel_booking_system` will be created with all tables and data

### Step 4: Configure Database Connection

Edit `api/config.php` (lines 17-20):

```php
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');  // Change if you set a password
define('DB_NAME', 'hotel_booking_system');
```

### Step 5: Test PHP Installation

Create a test file: `C:\xampp\htdocs\test.php`

```php
<?php
phpinfo();
?>
```

Visit http://localhost/test.php - you should see PHP info page.

### Step 6: Access Your Hotel System

Open your browser and go to:
```
http://localhost/grand-hotel-booking/login.html
```

**Default Admin Login:**
- Username: `admin`
- Password: `admin123`

**Guest:** Register a new account via the registration form

---

## 🔧 Configuration Options

### Enable Error Reporting (Development)

In `api/config.php`:
```php
// Line 7-8
error_reporting(E_ALL);
ini_set('display_errors', 1);
```

### Disable Error Reporting (Production)

```php
error_reporting(0);
ini_set('display_errors', 0);
```

### Change Database Password

```php
define('DB_PASS', 'your_mysql_password');
```

---

## 🌐 API Endpoints

### Guest Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register.php` | Register new user |
| POST | `/api/auth/login.php` | User login |
| GET | `/api/auth/me.php` | Verify token |
| GET | `/api/rooms/search.php` | Search available rooms |
| POST | `/api/bookings/create.php` | Create booking |
| GET | `/api/bookings/my-bookings.php` | Get user's bookings |
| PUT | `/api/bookings/cancel.php` | Cancel booking |
| DELETE | `/api/bookings/delete.php` | Delete booking |
| GET | `/api/bookings/all-history.php` | View all bookings |
| GET | `/api/rooms/inventory.php` | View room inventory |

### Admin Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/admin-login.php` | Admin login |
| GET | `/api/admin/dashboard-stats.php` | Dashboard statistics |
| GET | `/api/admin/all-bookings.php` | All bookings |
| GET | `/api/admin/all-rooms.php` | All rooms |
| GET | `/api/admin/all-users.php` | All users |
| GET | `/api/admin/user-bookings.php?userId=X` | User's bookings |
| PUT | `/api/admin/cancel-booking.php` | Cancel any booking |
| DELETE | `/api/admin/delete-booking.php` | Delete any booking |

---

## 🐛 Troubleshooting

### Problem: "Connection refused" or blank page

**Solution:**
1. Check if Apache is running in XAMPP
2. Check if MySQL is running
3. Verify you're accessing `http://localhost/grand-hotel-booking/` not `file:///`

### Problem: "Database connection failed"

**Solution:**
1. Open phpMyAdmin: http://localhost/phpmyadmin
2. Check if `hotel_booking_system` database exists
3. If not, run `schema.sql` again
4. Check credentials in `api/config.php`

### Problem: "Headers already sent" error

**Solution:**
- Make sure there's no whitespace or text before `<?php` in any PHP file
- Check for BOM (Byte Order Mark) in files - save files as "UTF-8 without BOM"

### Problem: Images not loading

**Solution:**
1. Verify `images/` folder exists
2. Run: `node generate-simple-images.js` (or use Node.js separately just for this)
3. Make sure Apache can read the images folder

### Problem: Session not persisting / tokens not working

**Solution:**
- Check `php.ini` settings: `session.save_path` must be writable
- In XAMPP: Usually `C:\xampp\tmp`
- Restart Apache

### Problem: CORS errors in browser console

**Solution:**
- The PHP config already has CORS headers
- If still issues, check browser console for specific CORS error
- Make sure you're accessing via `localhost`, not IP address

---

## 🌍 Deployment to Live Server

### Using cPanel

1. Upload all files to `public_html` or `public_html/hotel`
2. Create MySQL database via cPanel → MySQL Databases
3. Import `schema.sql` via phpMyAdmin
4. Update `api/config.php` with live database credentials
5. Access via `https://yourdomain.com/hotel/login.html`

### Using Shared Hosting (Hostinger, Bluehost, etc.)

1. Upload via FTP or File Manager
2. Create database and import SQL
3. Update config.php
4. Set folder permissions:
   - `api/` folder: 755
   - `.php` files: 644

### Using VPS (DigitalOcean, AWS, etc.)

```bash
# Install LAMP stack
sudo apt update
sudo apt install apache2 mysql-server php php-mysql

# Enable Apache modules
sudo a2enmod rewrite
sudo systemctl restart apache2

# Upload files to /var/www/html/hotel/

# Setup database
sudo mysql
CREATE DATABASE hotel_booking_system;
# Import schema.sql

# Set permissions
sudo chown -R www-data:www-data /var/www/html/hotel/
sudo chmod -R 755 /var/www/html/hotel/
```

---

## 📝 Notes

- **No Node.js needed** - pure PHP backend
- **Session-based auth** - tokens stored in PHP sessions
- **bcrypt password hashing** - secure by default
- **Prepared statements** - SQL injection protected
- **CORS enabled** - works with any frontend

---

## 🔒 Security Checklist

- [ ] Change default admin password
- [ ] Use strong `SESSION_SECRET` in production
- [ ] Disable error display in production (`display_errors = 0`)
- [ ] Use HTTPS in production
- [ ] Set proper file permissions (755 for folders, 644 for files)
- [ ] Keep PHP updated
- [ ] Backup database regularly

---

## 💡 Tips

- **Development:** Use XAMPP for easy local setup
- **Production:** Use a proper hosting service with PHP 8+ support
- **Database:** Keep backups of your MySQL database
- **Sessions:** PHP handles sessions automatically
- **Testing:** Use Postman or browser console to test API endpoints

---

## 🆘 Need Help?

Common issues:
1. Make sure XAMPP Apache & MySQL are running
2. Access via `localhost`, not `127.0.0.1` or IP
3. Check `api/config.php` database credentials
4. Verify database was created via schema.sql
5. Check browser console for JavaScript errors
6. Check Apache error logs: `C:\xampp\apache\logs\error.log`

Your hotel booking system is now powered by PHP! 🎉

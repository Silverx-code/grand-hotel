# PHP Backend - What Changed

## 🔄 Before & After

### BEFORE (Node.js)
```
Backend: Node.js + Express
Database Driver: mysql2
Dependencies: express, cors, bcryptjs, mysql2
Server: node server.js (port 3000)
Deployment: Render, Railway, Heroku
```

### AFTER (PHP)
```
Backend: PHP 8.x
Database Driver: MySQLi (built-in)
Dependencies: None (all built into PHP)
Server: Apache/Nginx + PHP
Deployment: Any PHP hosting, cPanel, shared hosting
```

---

## 📁 File Structure Comparison

### Node.js Structure (OLD)
```
/
├── server.js              ← Single server file
├── package.json
├── node_modules/
├── index.html
├── script-api.js
└── ...
```

### PHP Structure (NEW)
```
/
├── api/
│   ├── config.php         ← Database config
│   ├── auth/
│   │   ├── register.php   ← Each endpoint is a file
│   │   ├── login.php
│   │   └── admin-login.php
│   ├── bookings/
│   │   ├── create.php
│   │   ├── my-bookings.php
│   │   └── ...
│   ├── rooms/
│   │   └── search.php
│   └── admin/
│       └── ...
├── index.html
├── script-api.js          ← Updated API calls
└── ...
```

---

## 🔗 API Endpoint Changes

### Node.js (OLD)
```javascript
POST http://localhost:3000/api/auth/register
POST http://localhost:3000/api/auth/login
GET  http://localhost:3000/api/search_rooms
POST http://localhost:3000/api/create_booking
```

### PHP (NEW)
```javascript
POST http://localhost/grand-hotel-booking/api/auth/register.php
POST http://localhost/grand-hotel-booking/api/auth/login.php
GET  http://localhost/grand-hotel-booking/api/rooms/search.php
POST http://localhost/grand-hotel-booking/api/bookings/create.php
```

---

## 💻 Code Comparison

### Node.js Login Endpoint (OLD)
```javascript
// server.js
app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    // ... validation
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    const valid = await bcrypt.compare(password, user.password_hash);
    // ... create session
    res.json({ success: true, token, user });
});
```

### PHP Login Endpoint (NEW)
```php
<?php
// api/auth/login.php
require_once '../config.php';

$data = json_decode(file_get_contents('php://input'), true);
$email = $data['email'] ?? null;
// ... validation

$stmt = $conn->prepare("SELECT * FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$valid = verifyPassword($password, $user['password_hash']);
// ... create session

echo json_encode(['success' => true, 'token' => $token, 'user' => $user]);
?>
```

---

## ⚙️ Setup Comparison

### Node.js Setup (OLD)
```bash
1. Install Node.js
2. npm install
3. Setup MySQL
4. Run schema.sql
5. node server.js
6. Open http://localhost:3000
```

### PHP Setup (NEW)
```bash
1. Install XAMPP
2. Copy to htdocs/
3. Start Apache + MySQL
4. Run schema.sql via phpMyAdmin
5. Open http://localhost/grand-hotel-booking/
```

---

## ✅ Advantages of PHP Version

### 1. **Easier Deployment**
- Works on ANY shared hosting (Hostinger, Bluehost, etc.)
- No need for Node.js support
- Most hosting providers support PHP by default

### 2. **Simpler Setup**
- No npm install
- No node_modules folder (saves space)
- Just copy files and go

### 3. **Cheaper Hosting**
- Shared PHP hosting: $3-5/month
- Node.js hosting: $7-15/month minimum

### 4. **Built-in Features**
- PHP has MySQLi built-in
- Sessions handled automatically
- No external dependencies

### 5. **Familiar to Many**
- PHP powers 77% of websites
- Larger community support
- More hosting options

---

## 🎯 When to Use Each

### Use PHP When:
- ✅ Deploying to shared hosting
- ✅ Budget is limited
- ✅ Team knows PHP
- ✅ Need simple CRUD operations
- ✅ Want easy deployment

### Use Node.js When:
- ✅ Need real-time features (WebSockets)
- ✅ Building APIs for mobile apps
- ✅ Using serverless (AWS Lambda)
- ✅ Team prefers JavaScript everywhere
- ✅ Need non-blocking I/O

---

## 🔧 Key Differences

| Feature | Node.js | PHP |
|---------|---------|-----|
| Language | JavaScript | PHP |
| Execution | Asynchronous | Synchronous |
| Package Manager | npm | Composer (optional) |
| Web Server | Express | Apache/Nginx |
| Session Storage | Custom (in-memory) | Built-in |
| File Structure | Single file | Multiple files |
| Deployment | Specialized hosting | Any hosting |
| Cost | $$$ | $ |

---

## 🚀 Migration Complete!

Your hotel booking system now runs on PHP with these benefits:
- ✅ No npm install needed
- ✅ Works on cheap shared hosting
- ✅ Easier to deploy
- ✅ Same functionality
- ✅ All features preserved

**Both versions work identically** - just different backend technologies!

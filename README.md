# Grand Hotel Booking System

Complete hotel booking system with user authentication, admin dashboard, and room management.

## Features

### For Guests:
- User registration & login
- Search available rooms by date, type, and capacity
- View room details with images
- Make bookings with instant confirmation
- View personal booking history
- View all booking history (transparency)
- View room inventory and availability
- Cancel or delete bookings

### For Admins:
- Secure admin login (default: `admin` / `admin123`)
- Dashboard with statistics
- View all bookings system-wide
- View all rooms and availability
- View all registered guests
- Drill down into individual guest bookings
- Cancel or delete any booking
- Real-time revenue tracking

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Generate Room Images (Optional - already included)
```bash
npm run generate-images
```
This creates 20 unique SVG images in the `images/` folder (one per room).

### 3. Setup Database
- Open your MySQL client (Workbench, HeidiSQL, etc.)
- Run the entire `schema.sql` file
- This will create:
  - Database: `hotel_booking_system`
  - Tables: `admin_users`, `users`, `rooms`, `bookings`
  - 20 rooms with Naira pricing
  - Default admin account

### 4. Start the Server
```bash
node server.js
```

### 5. Open in Browser
```
http://localhost:3000/login.html
```

## Default Credentials

**Admin Login:**
- Username: `admin`
- Password: `admin123`

**Guest:** Create account via registration page

## File Structure

```
grand-hotel-booking/
├── server.js                    # Express backend API
├── schema.sql                   # Database setup script
├── package.json                 # Dependencies
├── generate-simple-images.js    # SVG image generator
├── login.html                   # Guest login/register
├── admin.html                   # Admin login
├── index.html                   # Guest booking interface
├── admin-dashboard.html         # Admin dashboard
├── script-api.js                # Guest frontend JS
├── styles.css                   # Styles
└── images/                      # Room images (20 SVG files)
    ├── single-101.jpg
    ├── single-102.jpg
    └── ... (18 more)
```

## Room Pricing (Naira)

| Room Type | Price Range |
|-----------|-------------|
| Single    | ₦15,000 - ₦30,000 |
| Double    | ₦50,000 - ₦90,000 |
| Suite     | ₦70,000 - ₦130,000 |
| Deluxe    | ₦80,000 - ₦150,000 |

## API Endpoints

### Guest Routes:
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - User login
- `GET /api/search_rooms` - Search available rooms
- `POST /api/create_booking` - Make a booking
- `GET /api/get_bookings` - Get user's bookings
- `GET /api/get_all_bookings_guest` - View all bookings
- `GET /api/get_all_rooms_guest` - View inventory
- `PUT /api/cancel_booking` - Cancel booking
- `DELETE /api/delete_booking` - Delete booking

### Admin Routes:
- `POST /api/auth/admin-login` - Admin login
- `GET /api/admin/dashboard-stats` - Dashboard data
- `GET /api/admin/get_all_bookings` - All bookings
- `GET /api/admin/get_all_rooms` - All rooms
- `GET /api/admin/get_all_users` - All users
- `GET /api/admin/user-bookings/:userId` - User's bookings
- `PUT /api/admin/cancel_booking` - Cancel any booking
- `DELETE /api/admin/delete_booking` - Delete any booking

## Technologies

- **Backend:** Node.js + Express
- **Database:** MySQL
- **Auth:** bcryptjs + session tokens
- **Frontend:** Vanilla JavaScript
- **Images:** SVG (no external dependencies)

## Notes

- Images are stored as SVG files (`.jpg` extension for compatibility)
- All files served via `express.static` 
- Token-based authentication (stored in sessionStorage)
- Responsive design for mobile & desktop

## Troubleshooting

**Images not showing:**
1. Make sure you ran `npm run generate-images`
2. Check that `images/` folder exists
3. Verify server is running with `express.static`

**Database errors:**
1. Ensure MySQL is running
2. Check credentials in `server.js` (lines 15-18)
3. Run `schema.sql` completely

**Login issues:**
1. Clear browser cache (Ctrl+Shift+R)
2. Check browser console for errors
3. Verify server is running on port 3000

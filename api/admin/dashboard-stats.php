<?php
/**
 * admin/dashboard-stats.php
 * Admin dashboard statistics
 */

require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

$session = verifyAdminSession();

$conn = getDBConnection();

// Get total rooms
$result = $conn->query("SELECT COUNT(*) as cnt FROM rooms");
$totalRooms = $result->fetch_assoc()['cnt'];

// Get total users
$result = $conn->query("SELECT COUNT(*) as cnt FROM users");
$totalUsers = $result->fetch_assoc()['cnt'];

// Get total bookings
$result = $conn->query("SELECT COUNT(*) as cnt FROM bookings");
$totalBookings = $result->fetch_assoc()['cnt'];

// Get confirmed bookings
$result = $conn->query("SELECT COUNT(*) as cnt FROM bookings WHERE status='confirmed'");
$confirmed = $result->fetch_assoc()['cnt'];

// Get cancelled bookings
$result = $conn->query("SELECT COUNT(*) as cnt FROM bookings WHERE status='cancelled'");
$cancelled = $result->fetch_assoc()['cnt'];

// Get total revenue
$result = $conn->query("SELECT COALESCE(SUM(total_price),0) as amt FROM bookings WHERE status='confirmed'");
$totalRevenue = $result->fetch_assoc()['amt'];

// Get bookings by room type
$result = $conn->query("
    SELECT r.room_type, COUNT(b.booking_id) as count
    FROM rooms r 
    LEFT JOIN bookings b ON r.room_id = b.room_id AND b.status='confirmed'
    GROUP BY r.room_type
");

$bookingsByType = [];
while ($row = $result->fetch_assoc()) {
    $bookingsByType[] = $row;
}

echo json_encode([
    'totalRooms' => (int)$totalRooms,
    'totalUsers' => (int)$totalUsers,
    'totalBookings' => (int)$totalBookings,
    'confirmed' => (int)$confirmed,
    'cancelled' => (int)$cancelled,
    'totalRevenue' => (float)$totalRevenue,
    'bookingsByType' => $bookingsByType
]);

$conn->close();
?>

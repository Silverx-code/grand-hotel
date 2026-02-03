<?php
/**
 * admin/all-users.php
 * Get all users with stats (admin view)
 */

require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

$session = verifyAdminSession();

$conn = getDBConnection();

$query = "
    SELECT
        u.user_id, u.name, u.email, u.phone, u.created_at,
        COUNT(b.booking_id) AS total_bookings,
        COUNT(CASE WHEN b.status = 'confirmed' THEN 1 END) AS active_bookings,
        COALESCE(SUM(CASE WHEN b.status = 'confirmed' THEN b.total_price END), 0) AS total_spent
    FROM users u
    LEFT JOIN bookings b ON u.user_id = b.user_id
    GROUP BY u.user_id
    ORDER BY u.created_at DESC
";

$result = $conn->query($query);

$users = [];
while ($row = $result->fetch_assoc()) {
    $users[] = $row;
}

echo json_encode($users);
$conn->close();
?>

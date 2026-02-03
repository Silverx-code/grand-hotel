<?php
/**
 * rooms/inventory.php
 * Get all rooms with availability status
 */

require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

$session = verifyUserSession();

$conn = getDBConnection();

$query = "
    SELECT 
        r.*,
        COUNT(CASE WHEN b.status = 'confirmed' AND b.check_out_date >= CURDATE() THEN 1 END) AS active_bookings,
        MAX(CASE WHEN b.status = 'confirmed' AND b.check_out_date >= CURDATE() THEN b.check_out_date END) AS next_available
    FROM rooms r
    LEFT JOIN bookings b ON r.room_id = b.room_id
    GROUP BY r.room_id
    ORDER BY r.room_number
";

$result = $conn->query($query);

$rooms = [];
while ($row = $result->fetch_assoc()) {
    $rooms[] = $row;
}

echo json_encode($rooms);
$conn->close();
?>

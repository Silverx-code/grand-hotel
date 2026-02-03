<?php
/**
 * bookings/all-history.php
 * Get all bookings (guest transparency view)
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
        b.booking_id, b.check_in_date, b.check_out_date,
        b.number_of_guests, b.total_price, b.status, b.booking_date,
        r.room_type, r.room_number,
        u.name AS guest_name, u.email, u.phone
    FROM bookings b
    JOIN rooms r ON b.room_id = r.room_id
    JOIN users u ON b.user_id = u.user_id
    ORDER BY b.booking_date DESC
";

$result = $conn->query($query);

$bookings = [];
while ($row = $result->fetch_assoc()) {
    $bookings[] = $row;
}

echo json_encode($bookings);
$conn->close();
?>

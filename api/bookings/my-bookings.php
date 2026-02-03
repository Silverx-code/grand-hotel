<?php
/**
 * bookings/my-bookings.php
 * Get current user's bookings
 */

require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

$session = verifyUserSession();

$conn = getDBConnection();

$stmt = $conn->prepare("
    SELECT 
        b.booking_id, b.check_in_date, b.check_out_date,
        b.number_of_guests, b.total_price, b.status, b.booking_date,
        r.room_type, r.room_number,
        u.name AS guest_name
    FROM bookings b
    JOIN rooms r ON b.room_id = r.room_id
    JOIN users u ON b.user_id = u.user_id
    WHERE b.user_id = ?
    ORDER BY b.booking_date DESC
");

$stmt->bind_param("i", $session['userId']);
$stmt->execute();
$result = $stmt->get_result();

$bookings = [];
while ($row = $result->fetch_assoc()) {
    $bookings[] = $row;
}

echo json_encode($bookings);

$stmt->close();
$conn->close();
?>

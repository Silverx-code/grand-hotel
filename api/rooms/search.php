<?php
/**
 * rooms/search.php
 * Search available rooms endpoint
 */

require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

$checkin = $_GET['checkin'] ?? null;
$checkout = $_GET['checkout'] ?? null;
$roomType = $_GET['roomType'] ?? '';
$guests = intval($_GET['guests'] ?? 1);

$conn = getDBConnection();

$query = "SELECT * FROM rooms WHERE status = 'available' AND capacity >= ?";
$params = [$guests];
$types = "i";

if ($roomType) {
    $query .= " AND room_type = ?";
    $params[] = $roomType;
    $types .= "s";
}

if ($checkin && $checkout) {
    $query .= " AND room_id NOT IN (
        SELECT room_id FROM bookings
        WHERE status = 'confirmed'
        AND check_in_date < ?
        AND check_out_date > ?
    )";
    $params[] = $checkout;
    $params[] = $checkin;
    $types .= "ss";
}

$stmt = $conn->prepare($query);
$stmt->bind_param($types, ...$params);
$stmt->execute();
$result = $stmt->get_result();

$rooms = [];
while ($row = $result->fetch_assoc()) {
    $rooms[] = $row;
}

echo json_encode($rooms);

$stmt->close();
$conn->close();
?>

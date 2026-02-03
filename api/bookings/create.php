<?php
/**
 * bookings/create.php
 * Create booking endpoint
 */

require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

$session = verifyUserSession();

$data = json_decode(file_get_contents('php://input'), true);

$roomId = $data['roomId'] ?? null;
$checkin = $data['checkin'] ?? null;
$checkout = $data['checkout'] ?? null;
$guests = $data['guests'] ?? null;
$total = $data['total'] ?? null;

if (!$roomId || !$checkin || !$checkout || !$guests || !$total) {
    http_response_code(400);
    echo json_encode(['error' => 'All fields are required']);
    exit();
}

$conn = getDBConnection();

$stmt = $conn->prepare("INSERT INTO bookings (user_id, room_id, check_in_date, check_out_date, number_of_guests, total_price) VALUES (?, ?, ?, ?, ?, ?)");
$stmt->bind_param("iissid", $session['userId'], $roomId, $checkin, $checkout, $guests, $total);

if ($stmt->execute()) {
    echo json_encode([
        'success' => true,
        'booking_id' => $conn->insert_id,
        'message' => 'Booking created successfully'
    ]);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Booking creation failed']);
}

$stmt->close();
$conn->close();
?>

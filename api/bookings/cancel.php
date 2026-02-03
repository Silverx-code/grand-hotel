<?php
/**
 * bookings/cancel.php
 * Cancel booking endpoint
 */

require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

$session = verifyUserSession();

$data = json_decode(file_get_contents('php://input'), true);
$bookingId = $data['bookingId'] ?? null;

if (!$bookingId) {
    http_response_code(400);
    echo json_encode(['error' => 'Booking ID required']);
    exit();
}

$conn = getDBConnection();

$stmt = $conn->prepare("UPDATE bookings SET status = 'cancelled' WHERE booking_id = ? AND user_id = ?");
$stmt->bind_param("ii", $bookingId, $session['userId']);

if ($stmt->execute()) {
    echo json_encode([
        'success' => true,
        'message' => 'Booking cancelled successfully'
    ]);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Cancellation failed']);
}

$stmt->close();
$conn->close();
?>

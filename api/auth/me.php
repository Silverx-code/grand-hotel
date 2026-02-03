<?php
/**
 * auth/me.php
 * Verify authentication token
 */

require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

$token = getAuthToken();

if (!$token) {
    http_response_code(401);
    echo json_encode(['error' => 'Not authenticated']);
    exit();
}

// Check if it's an admin or user token
if (isset($_SESSION['tokens'][$token])) {
    $session = $_SESSION['tokens'][$token];
    echo json_encode([
        'success' => true,
        'session' => $session
    ]);
} elseif (isset($_SESSION['admin_tokens'][$token])) {
    $session = $_SESSION['admin_tokens'][$token];
    echo json_encode([
        'success' => true,
        'session' => $session
    ]);
} else {
    http_response_code(401);
    echo json_encode(['error' => 'Invalid or expired token']);
}
?>

<?php
/**
 * auth/admin-login.php
 * Admin login endpoint
 */

require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

$data = json_decode(file_get_contents('php://input'), true);

$username = $data['username'] ?? null;
$password = $data['password'] ?? null;

if (!$username || !$password) {
    http_response_code(400);
    echo json_encode(['error' => 'Username and password required']);
    exit();
}

$conn = getDBConnection();

$stmt = $conn->prepare("SELECT admin_id, username, password_hash, role FROM admin_users WHERE username = ?");
$stmt->bind_param("s", $username);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    http_response_code(401);
    echo json_encode(['error' => 'Invalid admin credentials']);
    exit();
}

$admin = $result->fetch_assoc();

if (!verifyPassword($password, $admin['password_hash'])) {
    http_response_code(401);
    echo json_encode(['error' => 'Invalid admin credentials']);
    exit();
}

$token = generateToken();

$_SESSION['admin_tokens'][$token] = [
    'adminId' => $admin['admin_id'],
    'username' => $admin['username'],
    'role' => $admin['role'],
    'createdAt' => time()
];

echo json_encode([
    'success' => true,
    'token' => $token,
    'admin' => [
        'admin_id' => $admin['admin_id'],
        'username' => $admin['username'],
        'role' => $admin['role']
    ]
]);

$stmt->close();
$conn->close();
?>

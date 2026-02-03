<?php
/**
 * auth/login.php
 * User login endpoint
 */

require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

$data = json_decode(file_get_contents('php://input'), true);

$email = $data['email'] ?? null;
$password = $data['password'] ?? null;

if (!$email || !$password) {
    http_response_code(400);
    echo json_encode(['error' => 'Email and password required']);
    exit();
}

$conn = getDBConnection();

$stmt = $conn->prepare("SELECT user_id, name, email, password_hash FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    http_response_code(401);
    echo json_encode(['error' => 'Invalid email or password']);
    exit();
}

$user = $result->fetch_assoc();

if (!verifyPassword($password, $user['password_hash'])) {
    http_response_code(401);
    echo json_encode(['error' => 'Invalid email or password']);
    exit();
}

$token = generateToken();

$_SESSION['tokens'][$token] = [
    'userId' => $user['user_id'],
    'email' => $user['email'],
    'role' => 'user',
    'createdAt' => time()
];

echo json_encode([
    'success' => true,
    'token' => $token,
    'user' => [
        'user_id' => $user['user_id'],
        'name' => $user['name'],
        'email' => $user['email']
    ]
]);

$stmt->close();
$conn->close();
?>

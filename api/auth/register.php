<?php
/**
 * auth/register.php
 * User registration endpoint
 */

require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

$data = json_decode(file_get_contents('php://input'), true);

$name = $data['name'] ?? null;
$email = $data['email'] ?? null;
$password = $data['password'] ?? null;
$phone = $data['phone'] ?? null;

if (!$name || !$email || !$password) {
    http_response_code(400);
    echo json_encode(['error' => 'Name, email and password are required']);
    exit();
}

$conn = getDBConnection();

// Check if email already exists
$stmt = $conn->prepare("SELECT user_id FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    http_response_code(409);
    echo json_encode(['error' => 'Email already registered']);
    exit();
}

// Create new user
$passwordHash = hashPassword($password);
$stmt = $conn->prepare("INSERT INTO users (name, email, password_hash, phone) VALUES (?, ?, ?, ?)");
$stmt->bind_param("ssss", $name, $email, $passwordHash, $phone);

if ($stmt->execute()) {
    $userId = $conn->insert_id;
    $token = generateToken();
    
    // Store session
    $_SESSION['tokens'][$token] = [
        'userId' => $userId,
        'email' => $email,
        'role' => 'user',
        'createdAt' => time()
    ];
    
    echo json_encode([
        'success' => true,
        'token' => $token,
        'user' => [
            'user_id' => $userId,
            'name' => $name,
            'email' => $email
        ]
    ]);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Registration failed']);
}

$stmt->close();
$conn->close();
?>

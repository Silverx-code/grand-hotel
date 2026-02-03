<?php
/**
 * config.php
 * Database configuration and connection
 */

// Enable error reporting for development (disable in production)
error_reporting(E_ALL);
ini_set('display_errors', 1);

// CORS Headers
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database configuration
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'hotel_booking_system');

// Create database connection
function getDBConnection() {
    try {
        $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
        
        if ($conn->connect_error) {
            throw new Exception("Connection failed: " . $conn->connect_error);
        }
        
        $conn->set_charset("utf8mb4");
        return $conn;
        
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Database connection failed']);
        exit();
    }
}

// Session management
session_start();

// Helper function to generate random token
function generateToken() {
    return bin2hex(random_bytes(32));
}

// Helper function to hash password
function hashPassword($password) {
    return password_hash($password, PASSWORD_BCRYPT);
}

// Helper function to verify password
function verifyPassword($password, $hash) {
    return password_verify($password, $hash);
}

// Get Authorization token from header
function getAuthToken() {
    $headers = getallheaders();
    if (isset($headers['Authorization'])) {
        $auth = $headers['Authorization'];
        if (strpos($auth, 'Bearer ') === 0) {
            return substr($auth, 7);
        }
    }
    return null;
}

// Verify user session
function verifyUserSession() {
    $token = getAuthToken();
    if (!$token || !isset($_SESSION['tokens'][$token])) {
        http_response_code(401);
        echo json_encode(['error' => 'User authentication required']);
        exit();
    }
    return $_SESSION['tokens'][$token];
}

// Verify admin session
function verifyAdminSession() {
    $token = getAuthToken();
    if (!$token || !isset($_SESSION['admin_tokens'][$token])) {
        http_response_code(403);
        echo json_encode(['error' => 'Admin access required']);
        exit();
    }
    return $_SESSION['admin_tokens'][$token];
}

// Initialize session token storage if not exists
if (!isset($_SESSION['tokens'])) {
    $_SESSION['tokens'] = [];
}
if (!isset($_SESSION['admin_tokens'])) {
    $_SESSION['admin_tokens'] = [];
}
?>

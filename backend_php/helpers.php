<?php
require_once __DIR__ . '/config.php';

function sendCorsHeaders(): void
{
    header('Access-Control-Allow-Origin: ' . API_ORIGIN);
    header('Access-Control-Allow-Methods: GET, POST, PATCH, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
    header('Access-Control-Allow-Credentials: true');
}

function responseJson($data, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function getRequestBody(): array
{
    $body = json_decode(file_get_contents('php://input'), true);
    return is_array($body) ? $body : [];
}

function getBearerToken(): ?string
{
    $headers = getallheaders();
    if (isset($headers['Authorization'])) {
        $parts = explode(' ', $headers['Authorization']);
        if (count($parts) === 2 && $parts[0] === 'Bearer') {
            return $parts[1];
        }
    }
    if (isset($_SERVER['HTTP_AUTHORIZATION'])) {
        $parts = explode(' ', $_SERVER['HTTP_AUTHORIZATION']);
        if (count($parts) === 2 && $parts[0] === 'Bearer') {
            return $parts[1];
        }
    }
    return null;
}

function requireAuth($conn): array
{
    $token = getBearerToken();
    if (!$token) {
        responseJson(['message' => 'Authentication required'], 401);
    }

    $payload = jwtDecode($token, JWT_SECRET);
    if (!$payload || !isset($payload['user_id'])) {
        responseJson(['message' => 'Invalid or expired token'], 401);
    }

    $stmt = $conn->prepare('SELECT id, name, email, phone, role FROM users WHERE id = ?');
    $stmt->bind_param('i', $payload['user_id']);
    $stmt->execute();
    $result = $stmt->get_result();
    $user = $result->fetch_assoc();
    if (!$user) {
        responseJson(['message' => 'User not found'], 401);
    }

    return $user;
}

function requireAdmin($conn): array
{
    $user = requireAuth($conn);
    if ($user['role'] !== 'admin') {
        responseJson(['message' => 'Admin access required'], 403);
    }
    return $user;
}

function sanitizeValue($conn, $value)
{
    return dbEscape($conn, trim((string)$value));
}

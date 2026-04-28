<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/jwt.php';
require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/services.php';

sendCorsHeaders();
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$uri = rtrim(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), '/');
$script = rtrim(dirname($_SERVER['SCRIPT_NAME']), '/');
if ($script !== '' && strpos($uri, $script) === 0) {
    $uri = substr($uri, strlen($script));
}
$uri = preg_replace('#^/api#', '', $uri);
$uri = trim($uri, '/');
$segments = explode('/', $uri);
$resource = $segments[0] ?? '';
$id = $segments[1] ?? null;
$action = $segments[2] ?? null;
$body = getRequestBody();
$conn = dbConnect();

switch ($resource) {
    case 'auth':
        handleAuth($conn, $segments, $body);
        break;
    case 'services':
        handleServices($conn);
        break;
    case 'categories':
        handleCategories($conn);
        break;
    case 'technicians':
        handleTechnicians($conn);
        break;
    case 'bookings':
        handleBookings($conn, $segments, $body);
        break;
    case 'admin':
        handleAdmin($conn, $segments, $body);
        break;
    default:
        responseJson(['message' => 'Endpoint not found'], 404);
}

function handleAuth($conn, $segments, $body)
{
    $method = $_SERVER['REQUEST_METHOD'];
    $action = $segments[1] ?? '';

    if ($method === 'POST' && $action === 'signup') {
        signup($conn, $body);
    }
    if ($method === 'POST' && $action === 'login') {
        login($conn, $body);
    }
    if ($method === 'GET' && $action === 'me') {
        $user = requireAuth($conn);
        responseJson([ 'id' => (int)$user['id'], 'name' => $user['name'], 'email' => $user['email'], 'phone' => $user['phone'], 'role' => $user['role'] ]);
    }

    responseJson(['message' => 'Auth endpoint not found'], 404);
}

function signup($conn, $body)
{
    $name = trim($body['name'] ?? '');
    $email = strtolower(trim($body['email'] ?? ''));
    $password = $body['password'] ?? '';
    $phone = trim($body['phone'] ?? '');

    if (!$name || !$email || !$password) {
        responseJson(['message' => 'Name, email and password are required'], 400);
    }

    $stmt = $conn->prepare('SELECT id FROM users WHERE email = ?');
    $stmt->bind_param('s', $email);
    $stmt->execute();
    if ($stmt->get_result()->num_rows > 0) {
        responseJson(['message' => 'Email already registered'], 409);
    }

    $hashed = password_hash($password, PASSWORD_DEFAULT);
    $role = 'user';
    $stmt = $conn->prepare('INSERT INTO users (name, email, password, phone, role) VALUES (?, ?, ?, ?, ?)');
    $stmt->bind_param('sssss', $name, $email, $hashed, $phone, $role);
    if (!$stmt->execute()) {
        responseJson(['message' => 'Unable to create user'], 500);
    }

    $userId = $stmt->insert_id;
    $token = jwtEncode(['user_id' => $userId], JWT_SECRET, 60 * 60 * 24 * 7);
    responseJson(['token' => $token, 'user' => ['id' => $userId, 'name' => $name, 'email' => $email, 'phone' => $phone, 'role' => $role]], 201);
}

function login($conn, $body)
{
    $email = strtolower(trim($body['email'] ?? ''));
    $password = $body['password'] ?? '';

    if (!$email || !$password) {
        responseJson(['message' => 'Email and password are required'], 400);
    }

    $stmt = $conn->prepare('SELECT id, name, email, password, phone, role FROM users WHERE email = ?');
    $stmt->bind_param('s', $email);
    $stmt->execute();
    $result = $stmt->get_result();
    $user = $result->fetch_assoc();

    if (!$user || !password_verify($password, $user['password'])) {
        responseJson(['message' => 'Invalid email or password'], 401);
    }

    $token = jwtEncode(['user_id' => $user['id']], JWT_SECRET, 60 * 60 * 24 * 7);
    responseJson(['token' => $token, 'user' => ['id' => (int)$user['id'], 'name' => $user['name'], 'email' => $user['email'], 'phone' => $user['phone'], 'role' => $user['role']]]);
}

function handleServices($conn)
{
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        responseJson(['message' => 'Method not allowed'], 405);
    }

    $category = $_GET['category'] ?? null;

    if ($category) {
        $sql = "SELECT s.id, s.code, s.name, s.description, s.duration, s.price, s.active,
                  GROUP_CONCAT(c.slug) AS category_slugs
                FROM services s
                LEFT JOIN service_categories sc ON s.id = sc.service_id
                LEFT JOIN categories c ON sc.category_id = c.id
                WHERE c.slug = ?
                GROUP BY s.id
                ORDER BY s.name";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('s', $category);
        $stmt->execute();
        $result = $stmt->get_result();
    } else {
        $sql = "SELECT s.id, s.code, s.name, s.description, s.duration, s.price, s.active,
                  GROUP_CONCAT(c.slug) AS category_slugs
                FROM services s
                LEFT JOIN service_categories sc ON s.id = sc.service_id
                LEFT JOIN categories c ON sc.category_id = c.id
                GROUP BY s.id
                ORDER BY s.name";
        $result = $conn->query($sql);
    }

    $services = [];
    while ($row = $result->fetch_assoc()) {
        $cats = [];
        if (!empty($row['category_slugs'])) {
            $cats = array_values(array_filter(array_map('trim', explode(',', $row['category_slugs']))));
        }
        $services[] = [
            'id' => (int)$row['id'],
            'code' => $row['code'],
            'name' => $row['name'],
            'description' => $row['description'],
            'duration' => $row['duration'],
            'price' => (float)$row['price'],
            'active' => (int)$row['active'],
            'categories' => $cats
        ];
    }

    responseJson(['services' => $services]);
}

function handleCategories($conn)
{
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        responseJson(['message' => 'Method not allowed'], 405);
    }
    $result = $conn->query('SELECT id, slug, name, description FROM categories ORDER BY name');
    responseJson(['categories' => dbFetchAssoc($result)]);
}

function handleTechnicians($conn)
{
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        responseJson(['message' => 'Method not allowed'], 405);
    }
    $result = $conn->query('SELECT id, name, phone, rating, reviews, skills FROM technicians ORDER BY name');
    responseJson(['technicians' => dbFetchAssoc($result)]);
}

function handleBookings($conn, $segments, $body)
{
    $method = $_SERVER['REQUEST_METHOD'];
    $bookingId = $segments[1] ?? null;
    $subAction = $segments[2] ?? null;

    if ($method === 'GET' && $bookingId === null) {
        $user = requireAuth($conn);

        $baseSql = "SELECT b.id, b.user_id, b.service_id, s.name AS service_name, s.code AS service_code, s.price AS service_price,
                        b.technician_id, t.name AS technician_name, t.rating AS technician_rating,
                        b.name, b.phone, b.address, b.date, b.time_slot, b.amount, b.status, b.payment_status, b.created_at
                    FROM bookings b
                    LEFT JOIN services s ON b.service_id = s.id
                    LEFT JOIN technicians t ON b.technician_id = t.id";

        if ($user['role'] === 'admin') {
            $sql = $baseSql . ' ORDER BY b.id DESC';
            $result = $conn->query($sql);
            responseJson(['bookings' => dbFetchAssoc($result)]);
        }

        $stmt = $conn->prepare($baseSql . ' WHERE b.user_id = ? ORDER BY b.id DESC');
        $stmt->bind_param('i', $user['id']);
        $stmt->execute();
        responseJson(['bookings' => dbFetchAssoc($stmt->get_result())]);
    }

    if ($method === 'GET' && $bookingId === 'available-slots') {
        responseJson(['slots' => getAvailableSlots()]);
    }

    if ($method === 'GET' && $bookingId !== null) {
        $user = requireAuth($conn);
        $stmt = $conn->prepare('SELECT * FROM bookings WHERE id = ?');
        $stmt->bind_param('i', $bookingId);
        $stmt->execute();
        $booking = $stmt->get_result()->fetch_assoc();
        if (!$booking) {
            responseJson(['message' => 'Booking not found'], 404);
        }
        if ($user['role'] !== 'admin' && $booking['user_id'] != $user['id']) {
            responseJson(['message' => 'Access denied'], 403);
        }
        responseJson($booking);
    }

    if ($method === 'POST' && $bookingId === null) {
        $user = requireAuth($conn);
        createBooking($conn, $user, $body);
    }

    if ($method === 'PATCH' && $bookingId !== null && $subAction === 'reschedule') {
        $user = requireAuth($conn);
        rescheduleBooking($conn, $user, $bookingId, $body);
    }

    if ($method === 'POST' && $bookingId !== null && $subAction === 'review') {
        $user = requireAuth($conn);
        submitReview($conn, $user, $bookingId, $body);
    }

    if ($method === 'PATCH' && $bookingId !== null && $subAction === null) {
        $user = requireAuth($conn);
        updateBooking($conn, $user, $bookingId, $body);
    }

    responseJson(['message' => 'Booking endpoint not found'], 404);
}

function createBooking($conn, $user, $body)
{
    $serviceId = isset($body['serviceId']) ? (int)$body['serviceId'] : 0;
    $date = trim($body['date'] ?? '');
    $timeSlot = trim($body['timeSlot'] ?? '');
    $address = trim($body['address'] ?? '');
    $name = trim($body['name'] ?? '');
    $phone = trim($body['phone'] ?? '');

    if (!$serviceId || !$date || !$address || !$name || !$phone) {
        responseJson(['message' => 'Missing required booking fields'], 400);
    }

    // fetch service
    $stmt = $conn->prepare('SELECT id, price, name FROM services WHERE id = ?');
    $stmt->bind_param('i', $serviceId);
    $stmt->execute();
    $service = $stmt->get_result()->fetch_assoc();
    if (!$service) {
        responseJson(['message' => 'Service not found'], 404);
    }

    // assign a technician (simple random picker)
    $techRes = $conn->query('SELECT id, name, rating, reviews FROM technicians ORDER BY RAND() LIMIT 1');
    $technician = $techRes->fetch_assoc();

    $amount = (float)$service['price'];
    $status = 'confirmed';
    $paymentStatus = 'pending';

    $technicianId = $technician['id'] ?? null;

    $stmt = $conn->prepare('INSERT INTO bookings (user_id, service_id, technician_id, name, phone, address, date, time_slot, amount, status, payment_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
    $stmt->bind_param('iiisssssdss', $user['id'], $serviceId, $technicianId, $name, $phone, $address, $date, $timeSlot, $amount, $status, $paymentStatus);
    if (!$stmt->execute()) {
        responseJson(['message' => 'Unable to create booking', 'error' => $conn->error], 500);
    }
    $bookingId = $stmt->insert_id;

    $stmt = $conn->prepare('SELECT b.id, b.user_id, b.service_id, s.name AS service_name, s.code AS service_code, s.price AS service_price, b.technician_id, t.name AS technician_name, t.rating AS technician_rating, b.name, b.phone, b.address, b.date, b.time_slot, b.amount, b.status, b.payment_status, b.created_at FROM bookings b LEFT JOIN services s ON b.service_id = s.id LEFT JOIN technicians t ON b.technician_id = t.id WHERE b.id = ?');
    $stmt->bind_param('i', $bookingId);
    $stmt->execute();
    responseJson($stmt->get_result()->fetch_assoc(), 201);
}

function updateBooking($conn, $user, $bookingId, $body)
{
    $stmt = $conn->prepare('SELECT * FROM bookings WHERE id = ?');
    $stmt->bind_param('i', $bookingId);
    $stmt->execute();
    $booking = $stmt->get_result()->fetch_assoc();
    if (!$booking) {
        responseJson(['message' => 'Booking not found'], 404);
    }
    if ($user['role'] !== 'admin' && $booking['user_id'] != $user['id']) {
        responseJson(['message' => 'Access denied'], 403);
    }
    if ($booking['status'] === 'completed') {
        responseJson(['message' => 'Cannot cancel completed bookings'], 400);
    }
    $status = trim($body['status'] ?? $booking['status']);
    $paymentStatus = trim($body['paymentStatus'] ?? $booking['payment_status']);
    $stmt = $conn->prepare('UPDATE bookings SET status = ?, payment_status = ?, updated_at = NOW() WHERE id = ?');
    $stmt->bind_param('ssi', $status, $paymentStatus, $bookingId);
    $stmt->execute();
    $stmt = $conn->prepare('SELECT * FROM bookings WHERE id = ?');
    $stmt->bind_param('i', $bookingId);
    $stmt->execute();
    responseJson($stmt->get_result()->fetch_assoc());
}

function rescheduleBooking($conn, $user, $bookingId, $body)
{
    $stmt = $conn->prepare('SELECT * FROM bookings WHERE id = ?');
    $stmt->bind_param('i', $bookingId);
    $stmt->execute();
    $booking = $stmt->get_result()->fetch_assoc();
    if (!$booking) {
        responseJson(['message' => 'Booking not found'], 404);
    }
    if ($user['role'] !== 'admin' && $booking['user_id'] != $user['id']) {
        responseJson(['message' => 'Access denied'], 403);
    }

    $date = trim($body['date'] ?? $booking['date']);
    $timeSlot = trim($body['timeSlot'] ?? $booking['time_slot']);
    $status = 'rescheduled';

    $stmt = $conn->prepare('UPDATE bookings SET date = ?, time_slot = ?, status = ?, updated_at = NOW() WHERE id = ?');
    $stmt->bind_param('sssi', $date, $timeSlot, $status, $bookingId);
    $stmt->execute();
    $stmt = $conn->prepare('SELECT * FROM bookings WHERE id = ?');
    $stmt->bind_param('i', $bookingId);
    $stmt->execute();
    responseJson($stmt->get_result()->fetch_assoc());
}

function submitReview($conn, $user, $bookingId, $body)
{
    $rating = (int)($body['rating'] ?? 0);
    $comment = trim($body['comment'] ?? '');

    if ($rating < 1 || $rating > 5 || !$comment) {
        responseJson(['message' => 'Rating and comment are required'], 400);
    }

    $stmt = $conn->prepare('SELECT * FROM bookings WHERE id = ?');
    $stmt->bind_param('i', $bookingId);
    $stmt->execute();
    $booking = $stmt->get_result()->fetch_assoc();
    if (!$booking) {
        responseJson(['message' => 'Booking not found'], 404);
    }
    if ($user['role'] !== 'admin' && $booking['user_id'] != $user['id']) {
        responseJson(['message' => 'Access denied'], 403);
    }

    $stmt = $conn->prepare('INSERT INTO reviews (booking_id, rating, comment) VALUES (?, ?, ?)');
    $stmt->bind_param('iis', $bookingId, $rating, $comment);
    if (!$stmt->execute()) {
        responseJson(['message' => 'Unable to save review', 'error' => $conn->error], 500);
    }
    $reviewId = $stmt->insert_id;
    $stmt = $conn->prepare('SELECT * FROM reviews WHERE id = ?');
    $stmt->bind_param('i', $reviewId);
    $stmt->execute();
    responseJson($stmt->get_result()->fetch_assoc(), 201);
}

function handleAdmin($conn, $segments, $body)
{
    $sub = $segments[1] ?? '';
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        responseJson(['message' => 'Method not allowed'], 405);
    }
    switch ($sub) {
        case 'bookings':
            requireAdmin($conn);
            $sql = "SELECT b.id, b.user_id, b.service_id, s.name AS service_name, s.code AS service_code, s.price AS service_price,
                        b.technician_id, t.name AS technician_name, t.rating AS technician_rating,
                        b.name, b.phone, b.address, b.date, b.time_slot, b.amount, b.status, b.payment_status, b.created_at
                    FROM bookings b
                    LEFT JOIN services s ON b.service_id = s.id
                    LEFT JOIN technicians t ON b.technician_id = t.id
                    ORDER BY b.id DESC";
            $result = $conn->query($sql);
            responseJson(['bookings' => dbFetchAssoc($result)]);
            break;
        case 'services':
            requireAdmin($conn);
            // reuse DB-driven services list
            handleServices($conn);
            break;
        default:
            responseJson(['message' => 'Admin endpoint not found'], 404);
    }
}

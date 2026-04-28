<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/db.php';

$conn = dbConnect();

function seedUser($conn, $name, $email, $password, $phone, $role = 'user') {
    $stmt = $conn->prepare('SELECT id FROM users WHERE email = ?');
    $stmt->bind_param('s', $email);
    $stmt->execute();
    if ($stmt->get_result()->num_rows > 0) {
        return null;
    }

    $hash = password_hash($password, PASSWORD_DEFAULT);
    $stmt = $conn->prepare('INSERT INTO users (name, email, password, phone, role) VALUES (?, ?, ?, ?, ?)');
    $stmt->bind_param('sssss', $name, $email, $hash, $phone, $role);
    $stmt->execute();
    return $conn->insert_id;
}

function seedBooking($conn, $userId, $name, $phone, $serviceType, $date, $timeSlot, $address, $amount, $technician, $status = 'confirmed', $paymentStatus = 'paid') {
    $stmt = $conn->prepare('SELECT id FROM bookings WHERE user_id = ? AND service_type = ? AND date = ? AND time_slot = ?');
    $stmt->bind_param('isss', $userId, $serviceType, $date, $timeSlot);
    $stmt->execute();
    if ($stmt->get_result()->num_rows > 0) {
        return null;
    }

    $stmt = $conn->prepare('INSERT INTO bookings (user_id, name, phone, service_type, date, time_slot, address, amount, status, payment_status, technician_id, technician_name, technician_rating, technician_reviews, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())');
    $stmt->bind_param('isssssdsisssdi', $userId, $name, $phone, $serviceType, $date, $timeSlot, $address, $amount, $status, $paymentStatus, $technician['id'], $technician['name'], $technician['rating'], $technician['reviews']);
    $stmt->execute();
    return $conn->insert_id;
}

$seeds = [
    [
        'user' => ['name' => 'Admin User', 'email' => 'admin@serviceflex.com', 'password' => 'admin@123', 'phone' => '9999999999', 'role' => 'admin'],
        'bookings' => [],
    ],
    [
        'user' => ['name' => 'Demo User', 'email' => 'demo@serviceflex.com', 'password' => 'demo@123', 'phone' => '9000012345', 'role' => 'user'],
        'bookings' => [
            ['serviceType' => 'Home Cleaning', 'date' => '2026-05-05', 'timeSlot' => '10:00 AM - 12:00 PM', 'address' => '12 Green Park, Block B', 'amount' => 2799],
            ['serviceType' => 'AC Repair',    'date' => '2026-05-10', 'timeSlot' => '02:00 PM - 04:00 PM', 'address' => '74 Lakeview Road', 'amount' => 1499],
        ],
    ],
];

foreach ($seeds as $seed) {
    $user = $seed['user'];
    $userId = seedUser($conn, $user['name'], $user['email'], $user['password'], $user['phone'], $user['role']);
    if ($userId === null) {
        $stmt = $conn->prepare('SELECT id FROM users WHERE email = ?');
        $stmt->bind_param('s', $user['email']);
        $stmt->execute();
        $existing = $stmt->get_result()->fetch_assoc();
        $userId = $existing['id'];
    }

    foreach ($seed['bookings'] as $booking) {
        seedBooking(
            $conn,
            $userId,
            $user['name'],
            $user['phone'],
            $booking['serviceType'],
            $booking['date'],
            $booking['timeSlot'],
            $booking['address'],
            $booking['amount'],
            ['id' => 'tech-001', 'name' => 'Ravi Kumar', 'rating' => 4.8, 'reviews' => 156],
            'confirmed',
            'paid'
        );
    }
}

echo "Seeder complete. Admin user: admin@serviceflex.com / admin@123\n";
echo "Demo user: demo@serviceflex.com / demo@123\n";

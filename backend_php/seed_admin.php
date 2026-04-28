<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/db.php';

$conn = dbConnect();
$email = 'admin@serviceflex.com';
$name = 'Admin User';
$password = 'admin@123';
$phone = '9999999999';
$role = 'admin';
$hash = password_hash($password, PASSWORD_DEFAULT);

$stmt = $conn->prepare('SELECT id FROM users WHERE email = ?');
$stmt->bind_param('s', $email);
$stmt->execute();
if ($stmt->get_result()->num_rows > 0) {
    echo "Admin user already exists: $email\n";
    exit;
}

$stmt = $conn->prepare('INSERT INTO users (name, email, password, phone, role) VALUES (?, ?, ?, ?, ?)');
$stmt->bind_param('sssss', $name, $email, $hash, $phone, $role);
if ($stmt->execute()) {
    echo "Admin user created: $email\n";
} else {
    echo "Failed to create admin user: " . $stmt->error . "\n";
}
        
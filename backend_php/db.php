<?php
require_once __DIR__ . '/config.php';

function dbConnect()
{
    $mysqli = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    if ($mysqli->connect_error) {
        responseJson(['message' => 'Database connection failed', 'error' => $mysqli->connect_error], 500);
        exit;
    }
    $mysqli->set_charset('utf8mb4');
    return $mysqli;
}

function dbFetchAssoc($result)
{
    $rows = [];
    while ($row = $result->fetch_assoc()) {
        $rows[] = $row;
    }
    return $rows;
}

function dbEscape($conn, $value)
{
    return $conn->real_escape_string($value);
}

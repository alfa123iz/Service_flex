<?php
require_once __DIR__ . '/init.php';
$admin = $_SESSION['admin_user'] ?? null;
?>
<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>Admin — ServiceFlex</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header class="admin-header">
    <div class="container">
      <h1><a href="dashboard.php">ServiceFlex Admin</a></h1>
      <nav>
        <a href="dashboard.php">Dashboard</a>
        <a href="bookings.php">Bookings</a>
        <a href="services.php">Services</a>
        <a href="technicians.php">Technicians</a>
        <a href="reviews.php">Reviews</a>
        <a href="logout.php">Logout</a>
      </nav>
      <div class="admin-welcome">Logged in as: <?php echo e($admin['name'] ?? '-') ?></div>
    </div>
  </header>
  <main class="admin-main container">

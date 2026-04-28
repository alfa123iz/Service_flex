<?php
require_once __DIR__ . '/init.php';
// destroy admin session and redirect to login
$_SESSION['admin_user'] = null;
session_destroy();
header('Location: login.php');
exit;

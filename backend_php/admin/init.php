<?php
// Admin init: session, DB, helpers
require_once __DIR__ . '/../config.php';
require_once __DIR__ . '/../db.php';

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

function isAdminSession(): bool
{
    return !empty($_SESSION['admin_user']) && !empty($_SESSION['admin_user']['id']);
}

function requireAdminSession()
{
    if (!isAdminSession()) {
        header('Location: login.php');
        exit;
    }
}

function e($v) { return htmlspecialchars((string)$v, ENT_QUOTES|ENT_SUBSTITUTE, 'UTF-8'); }

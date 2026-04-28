<?php
require_once __DIR__ . '/init.php';

$conn = dbConnect();
$errors = [];
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = strtolower(trim($_POST['email'] ?? ''));
    $password = $_POST['password'] ?? '';

    if (!$email || !$password) {
        $errors[] = 'Email and password required.';
    } else {
        $stmt = $conn->prepare('SELECT id, name, email, password, role FROM users WHERE email = ? AND role = "admin"');
        $stmt->bind_param('s', $email);
        $stmt->execute();
        $user = $stmt->get_result()->fetch_assoc();
        if (!$user || !password_verify($password, $user['password'])) {
            $errors[] = 'Invalid credentials.';
        } else {
            // success
            $_SESSION['admin_user'] = [
                'id' => (int)$user['id'],
                'name' => $user['name'],
                'email' => $user['email']
            ];
            header('Location: dashboard.php');
            exit;
        }
    }
}
?><!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>Admin Login — ServiceFlex</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="admin-wrapper">
    <h1>ServiceFlex — Admin Login</h1>
    <?php if ($errors): ?>
      <div class="error"><?php foreach ($errors as $err) echo '<div>'.e($err).'</div>'; ?></div>
    <?php endif; ?>

    <form method="post" class="admin-form">
      <label>Email
        <input name="email" type="email" value="<?php echo e($_POST['email'] ?? 'admin@serviceflex.com') ?>" required>
      </label>
      <label>Password
        <input name="password" type="password" value="<?php echo e($_POST['password'] ?? 'admin@123') ?>" required>
      </label>
      <div class="form-actions">
        <button type="submit" class="btn">Sign in</button>
      </div>
    </form>

    <div class="demo-creds">
      <strong>Demo admin:</strong>
      <div>Email: admin@serviceflex.com</div>
      <div>Password: admin@123</div>
    </div>
  </div>
</body>
</html>
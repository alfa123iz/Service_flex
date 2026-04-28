<?php
require_once __DIR__ . '/init.php';
requireAdminSession();
$conn = dbConnect();

$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
$action = $_GET['action'] ?? '';
$errors = [];
$service = ['code'=>'','name'=>'','description'=>'','duration'=>'','price'=>0,'active'=>1];

if ($id) {
    $stmt = $conn->prepare('SELECT id, code, name, description, duration, price, active FROM services WHERE id = ?');
    $stmt->bind_param('i', $id);
    $stmt->execute();
    $service = $stmt->get_result()->fetch_assoc() ?: $service;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $code = trim($_POST['code'] ?? '');
    $name = trim($_POST['name'] ?? '');
    $description = trim($_POST['description'] ?? '');
    $duration = trim($_POST['duration'] ?? '');
    $price = (float)($_POST['price'] ?? 0);
    $active = isset($_POST['active']) ? 1 : 0;

    if (!$code || !$name) {
        $errors[] = 'Code and Name are required.';
    }

    if (empty($errors)) {
        if (!empty($_POST['id'])) {
            // update
            $sid = (int)$_POST['id'];
            $stmt = $conn->prepare('UPDATE services SET code=?, name=?, description=?, duration=?, price=?, active=? WHERE id=?');
            $stmt->bind_param('ssssdii', $code, $name, $description, $duration, $price, $active, $sid);
            $stmt->execute();
            header('Location: services.php');
            exit;
        } else {
            // create
            $stmt = $conn->prepare('INSERT INTO services (code, name, description, duration, price, active) VALUES (?, ?, ?, ?, ?, ?)');
            $stmt->bind_param('sssdid', $code, $name, $description, $duration, $price, $active);
            $stmt->execute();
            header('Location: services.php');
            exit;
        }
    }
}

require __DIR__ . '/header.php';
?>
  <section class="card">
    <h2><?php echo $id ? 'Edit Service' : 'New Service' ?></h2>
    <?php if ($errors): ?>
      <div class="error"><?php foreach ($errors as $err) echo '<div>'.e($err).'</div>'; ?></div>
    <?php endif; ?>

    <form method="post" class="admin-form">
      <?php if ($id): ?><input type="hidden" name="id" value="<?php echo e($id) ?>"><?php endif; ?>
      <label>Code
        <input name="code" value="<?php echo e($service['code'] ?? '') ?>">
      </label>
      <label>Name
        <input name="name" value="<?php echo e($service['name'] ?? '') ?>">
      </label>
      <label>Description
        <textarea name="description" rows="4"><?php echo e($service['description'] ?? '') ?></textarea>
      </label>
      <label>Duration
        <input name="duration" value="<?php echo e($service['duration'] ?? '') ?>">
      </label>
      <label>Price
        <input name="price" type="number" step="0.01" value="<?php echo e($service['price'] ?? 0) ?>">
      </label>
      <label><input type="checkbox" name="active" <?php echo (!empty($service['active'])? 'checked':'') ?>> Active</label>

      <div class="form-actions">
        <button class="btn" type="submit"><?php echo $id ? 'Save Changes' : 'Create Service' ?></button>
        <a class="btn ghost" href="services.php">Cancel</a>
      </div>
    </form>
  </section>

<?php require __DIR__ . '/footer.php'; ?>

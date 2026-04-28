<?php
require_once __DIR__ . '/init.php';
requireAdminSession();
$conn = dbConnect();

$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
$errors = [];
$tech = ['name'=>'','phone'=>'','rating'=>0,'reviews'=>0,'skills'=>''];
if ($id) {
    $stmt = $conn->prepare('SELECT id, name, phone, rating, reviews, skills FROM technicians WHERE id = ?');
    $stmt->bind_param('i', $id);
    $stmt->execute();
    $tech = $stmt->get_result()->fetch_assoc() ?: $tech;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $phone = trim($_POST['phone'] ?? '');
    $rating = (float)($_POST['rating'] ?? 0);
    $reviews = (int)($_POST['reviews'] ?? 0);
    $skills = trim($_POST['skills'] ?? '');
    if (!$name) { $errors[] = 'Name required'; }
    if (empty($errors)) {
        if (!empty($_POST['id'])) {
            $sid = (int)$_POST['id'];
            $stmt = $conn->prepare('UPDATE technicians SET name=?, phone=?, rating=?, reviews=?, skills=? WHERE id=?');
            $stmt->bind_param('ssdssi', $name, $phone, $rating, $reviews, $skills, $sid);
            $stmt->execute();
            header('Location: technicians.php'); exit;
        } else {
            $stmt = $conn->prepare('INSERT INTO technicians (name, phone, rating, reviews, skills) VALUES (?, ?, ?, ?, ?)');
            $stmt->bind_param('ssdis', $name, $phone, $rating, $reviews, $skills);
            $stmt->execute();
            header('Location: technicians.php'); exit;
        }
    }
}

require __DIR__ . '/header.php';
?>
  <section class="card">
    <h2><?php echo $id ? 'Edit Technician' : 'New Technician' ?></h2>
    <?php if ($errors): ?><div class="error"><?php foreach ($errors as $e) echo '<div>'.e($e).'</div>'; ?></div><?php endif; ?>
    <form method="post" class="admin-form">
      <?php if ($id): ?><input type="hidden" name="id" value="<?php echo e($id) ?>"><?php endif; ?>
      <label>Name<input name="name" value="<?php echo e($tech['name'] ?? '') ?>"></label>
      <label>Phone<input name="phone" value="<?php echo e($tech['phone'] ?? '') ?>"></label>
      <label>Rating<input name="rating" type="number" step="0.1" value="<?php echo e($tech['rating'] ?? 0) ?>"></label>
      <label>Reviews<input name="reviews" type="number" value="<?php echo e($tech['reviews'] ?? 0) ?>"></label>
      <label>Skills<textarea name="skills"><?php echo e($tech['skills'] ?? '') ?></textarea></label>
      <div class="form-actions">
        <button class="btn" type="submit"><?php echo $id ? 'Save' : 'Create' ?></button>
        <a class="btn ghost" href="technicians.php">Cancel</a>
      </div>
    </form>
  </section>
<?php require __DIR__ . '/footer.php'; ?>

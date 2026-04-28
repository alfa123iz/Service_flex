<?php
require_once __DIR__ . '/init.php';
requireAdminSession();
$conn = dbConnect();

require __DIR__ . '/header.php';

$res = $conn->query('SELECT id, code, name, description, duration, price, active FROM services ORDER BY name');
?>
  <section class="card">
    <div class="top-actions">
      <h2 style="margin:0">Services</h2>
      <div style="margin-left:auto">
        <a class="btn" href="services_edit.php?action=new">+ New Service</a>
      </div>
    </div>

    <table class="table">
      <thead><tr><th>ID</th><th>Code</th><th>Name</th><th>Price</th><th>Active</th><th>Actions</th></tr></thead>
      <tbody>
      <?php while ($r = $res->fetch_assoc()): ?>
        <tr>
          <td><?php echo e($r['id']) ?></td>
          <td><?php echo e($r['code']) ?></td>
          <td><?php echo e($r['name']) ?></td>
          <td>₹<?php echo e($r['price']) ?></td>
          <td><?php echo e($r['active']) ?></td>
          <td class="actions">
            <a class="btn ghost small" href="services_edit.php?id=<?php echo e($r['id']) ?>">Edit</a>
            <form method="post" class="inline-form" onsubmit="return confirm('Delete this service?')">
              <input type="hidden" name="action" value="delete">
              <input type="hidden" name="id" value="<?php echo e($r['id']) ?>">
              <button class="btn ghost small" type="submit">Delete</button>
            </form>
          </td>
        </tr>
      <?php endwhile; ?>
      </tbody>
    </table>
  </section>

<?php
// Handle delete (POST)
if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'delete') {
    $id = (int)($_POST['id'] ?? 0);
    if ($id) {
        $stmt = $conn->prepare('DELETE FROM services WHERE id = ?');
        $stmt->bind_param('i', $id);
        $stmt->execute();
        header('Location: services.php');
        exit;
    }
}

require __DIR__ . '/footer.php'; ?>

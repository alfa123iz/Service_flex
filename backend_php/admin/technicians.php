<?php
require_once __DIR__ . '/init.php';
requireAdminSession();
$conn = dbConnect();

// delete
if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'delete') {
    $id = (int)($_POST['id'] ?? 0);
    if ($id) {
        $stmt = $conn->prepare('DELETE FROM technicians WHERE id = ?');
        $stmt->bind_param('i', $id);
        $stmt->execute();
    }
    header('Location: technicians.php'); exit;
}

require __DIR__ . '/header.php';
$res = $conn->query('SELECT id, name, phone, rating, reviews, skills FROM technicians ORDER BY name');
?>
  <section class="card">
    <div class="top-actions">
      <h2 style="margin:0">Technicians</h2>
      <div style="margin-left:auto">
        <a class="btn" href="technicians_edit.php?action=new">+ New Technician</a>
      </div>
    </div>

    <table class="table">
      <thead><tr><th>ID</th><th>Name</th><th>Phone</th><th>Rating</th><th>Reviews</th><th>Skills</th><th>Actions</th></tr></thead>
      <tbody>
      <?php while ($r = $res->fetch_assoc()): ?>
        <tr>
          <td><?php echo e($r['id']) ?></td>
          <td><?php echo e($r['name']) ?></td>
          <td><?php echo e($r['phone']) ?></td>
          <td><?php echo e($r['rating']) ?></td>
          <td><?php echo e($r['reviews']) ?></td>
          <td><?php echo e($r['skills']) ?></td>
          <td class="actions">
            <a class="btn ghost small" href="technicians_edit.php?id=<?php echo e($r['id']) ?>">Edit</a>
            <form method="post" class="inline-form" onsubmit="return confirm('Delete this technician?')">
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

<?php require __DIR__ . '/footer.php'; ?>

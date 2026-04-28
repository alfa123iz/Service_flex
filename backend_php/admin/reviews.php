<?php
require_once __DIR__ . '/init.php';
requireAdminSession();
$conn = dbConnect();

// delete review
if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'delete') {
    $id = (int)($_POST['id'] ?? 0);
    if ($id) {
        $stmt = $conn->prepare('DELETE FROM reviews WHERE id = ?');
        $stmt->bind_param('i', $id);
        $stmt->execute();
    }
    header('Location: reviews.php'); exit;
}

require __DIR__ . '/header.php';

$sql = "SELECT r.id, r.rating, r.comment, r.submitted_at, b.id AS booking_id, b.user_id, s.name AS service_name, u.name AS user_name, u.email AS user_email
        FROM reviews r
        LEFT JOIN bookings b ON r.booking_id = b.id
        LEFT JOIN services s ON b.service_id = s.id
        LEFT JOIN users u ON b.user_id = u.id
        ORDER BY r.submitted_at DESC";
$res = $conn->query($sql);
?>
  <section class="card">
    <h2>Reviews</h2>
    <table class="table">
      <thead><tr><th>ID</th><th>Rating</th><th>Comment</th><th>Service</th><th>User</th><th>Date</th><th>Actions</th></tr></thead>
      <tbody>
      <?php while ($r = $res->fetch_assoc()): ?>
        <tr>
          <td><?php echo e($r['id']) ?></td>
          <td><?php echo e($r['rating']) ?></td>
          <td><?php echo e($r['comment']) ?></td>
          <td><?php echo e($r['service_name'] ?? '-') ?> (booking #<?php echo e($r['booking_id']) ?>)</td>
          <td><?php echo e($r['user_name'] ?? 'Guest') ?> &lt;<?php echo e($r['user_email'] ?? '') ?>&gt;</td>
          <td><?php echo e($r['submitted_at']) ?></td>
          <td class="actions">
            <form method="post" class="inline-form" onsubmit="return confirm('Delete this review?')">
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

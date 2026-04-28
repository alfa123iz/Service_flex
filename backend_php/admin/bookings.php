<?php
require_once __DIR__ . '/init.php';
requireAdminSession();
$conn = dbConnect();

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'update_status') {
    $id = (int)($_POST['id'] ?? 0);
    $status = trim($_POST['status'] ?? '');
    if ($id && $status) {
        $stmt = $conn->prepare('UPDATE bookings SET status = ?, updated_at = NOW() WHERE id = ?');
        $stmt->bind_param('si', $status, $id);
        $stmt->execute();
    }
    header('Location: bookings.php');
    exit;
}

// Assign technician handler
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'assign_technician') {
  $id = (int)($_POST['id'] ?? 0);
  $techId = (int)($_POST['technician_id'] ?? 0);
  if ($id) {
    if ($techId) {
      $stmt = $conn->prepare('UPDATE bookings SET technician_id = ?, updated_at = NOW() WHERE id = ?');
      $stmt->bind_param('ii', $techId, $id);
      $stmt->execute();
    } else {
      $stmt = $conn->prepare('UPDATE bookings SET technician_id = NULL, updated_at = NOW() WHERE id = ?');
      $stmt->bind_param('i', $id);
      $stmt->execute();
    }
  }
  header('Location: bookings.php');
  exit;
}

require __DIR__ . '/header.php';

$sql = "SELECT b.id, b.name AS customer_name, b.phone, s.name AS service_name, t.id AS technician_id, t.name AS technician_name, b.date, b.time_slot, b.amount, b.status
        FROM bookings b
        LEFT JOIN services s ON b.service_id = s.id
        LEFT JOIN technicians t ON b.technician_id = t.id
        ORDER BY b.id DESC";
$res = $conn->query($sql);
// load technicians for assignment
$techRes = $conn->query('SELECT id, name FROM technicians ORDER BY name');
$techs = [];
while ($tr = $techRes->fetch_assoc()) { $techs[] = $tr; }
?>
  <section class="card">
    <h2>All Bookings</h2>
    <table class="table">
      <thead><tr><th>ID</th><th>Customer</th><th>Service</th><th>Tech</th><th>Date</th><th>Time</th><th>Status</th><th>Amount</th><th>Action</th></tr></thead>
      <tbody>
      <?php while ($r = $res->fetch_assoc()): ?>
        <tr>
          <td><?php echo e($r['id']) ?></td>
          <td><?php echo e($r['customer_name']) ?> (<?php echo e($r['phone']) ?>)</td>
          <td><?php echo e($r['service_name']) ?></td>
          <td><?php echo e($r['technician_name'] ?? '-') ?></td>
          <td><?php echo e($r['date']) ?></td>
          <td><?php echo e($r['time_slot']) ?></td>
          <td><?php echo e($r['status']) ?></td>
          <td>₹<?php echo e($r['amount']) ?></td>
          <td>
            <div class="actions">
              <form method="post" action="bookings.php" class="inline-form">
                <input type="hidden" name="action" value="update_status">
                <input type="hidden" name="id" value="<?php echo e($r['id']) ?>">
                <select name="status" class="select-inline">
                  <option value="pending" <?php echo ($r['status']==='pending' ? 'selected' : '') ?>>pending</option>
                  <option value="confirmed" <?php echo ($r['status']==='confirmed' ? 'selected' : '') ?>>confirmed</option>
                  <option value="completed" <?php echo ($r['status']==='completed' ? 'selected' : '') ?>>completed</option>
                  <option value="cancelled" <?php echo ($r['status']==='cancelled' ? 'selected' : '') ?>>cancelled</option>
                  <option value="rescheduled" <?php echo ($r['status']==='rescheduled' ? 'selected' : '') ?>>rescheduled</option>
                </select>
                <button class="btn small" type="submit">Save</button>
              </form>

              <form method="post" action="bookings.php" class="inline-form" style="margin-left:0.5rem">
                <input type="hidden" name="action" value="assign_technician">
                <input type="hidden" name="id" value="<?php echo e($r['id']) ?>">
                <select name="technician_id" class="select-inline">
                  <option value="">-- assign tech --</option>
                  <?php foreach ($techs as $t): ?>
                    <option value="<?php echo e($t['id']) ?>" <?php echo (isset($r['technician_id']) && $r['technician_id']==$t['id']) ? 'selected':''; ?>><?php echo e($t['name']) ?></option>
                  <?php endforeach; ?>
                </select>
                <button class="btn ghost small" type="submit">Assign</button>
              </form>
            </div>
          </td>
        </tr>
      <?php endwhile; ?>
      </tbody>
    </table>
  </section>

<?php require __DIR__ . '/footer.php'; ?>

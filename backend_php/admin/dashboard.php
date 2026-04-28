<?php
require_once __DIR__ . '/init.php';
requireAdminSession();
$conn = dbConnect();

// counts
$cntServices = $conn->query('SELECT COUNT(*) AS c FROM services')->fetch_assoc()['c'] ?? 0;
$cntBookings = $conn->query('SELECT COUNT(*) AS c FROM bookings')->fetch_assoc()['c'] ?? 0;
$cntTech = $conn->query('SELECT COUNT(*) AS c FROM technicians')->fetch_assoc()['c'] ?? 0;

require __DIR__ . '/header.php';
?>
  <section class="card">
    <h2>Overview</h2>
    <div class="grid">
      <div class="stat">Services<br><strong><?php echo e($cntServices) ?></strong></div>
      <div class="stat">Bookings<br><strong><?php echo e($cntBookings) ?></strong></div>
      <div class="stat">Technicians<br><strong><?php echo e($cntTech) ?></strong></div>
    </div>
  </section>

  <section class="card">
    <h2>Recent Bookings</h2>
    <?php
    $sql = "SELECT b.id, b.name AS customer_name, b.phone, s.name AS service_name, t.name AS technician_name, b.date, b.time_slot, b.amount, b.status
            FROM bookings b
            LEFT JOIN services s ON b.service_id = s.id
            LEFT JOIN technicians t ON b.technician_id = t.id
            ORDER BY b.id DESC LIMIT 10";
    $res = $conn->query($sql);
    ?>
    <table class="table">
      <thead><tr><th>ID</th><th>Customer</th><th>Service</th><th>Tech</th><th>Date</th><th>Status</th><th>Amount</th></tr></thead>
      <tbody>
      <?php while ($r = $res->fetch_assoc()): ?>
        <tr>
          <td><?php echo e($r['id']) ?></td>
          <td><?php echo e($r['customer_name']) ?> (<?php echo e($r['phone']) ?>)</td>
          <td><?php echo e($r['service_name']) ?></td>
          <td><?php echo e($r['technician_name'] ?? '-') ?></td>
          <td><?php echo e($r['date']) ?></td>
          <td><?php echo e($r['status']) ?></td>
          <td>₹<?php echo e($r['amount']) ?></td>
        </tr>
      <?php endwhile; ?>
      </tbody>
    </table>
  </section>

<?php require __DIR__ . '/footer.php'; ?>

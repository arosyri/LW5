<?php
// load_events.php
global $pdo;
header('Content-Type: application/json; charset=utf-8');
require __DIR__ . '/db.php';

$run = isset($_GET['run_id']) ? $_GET['run_id'] : '';
if (!$run) { echo json_encode([]); exit; }

try {
    $stmt = $pdo->prepare("SELECT seq_no, mode, client_time, DATE_FORMAT(server_time, '%Y-%m-%d %H:%i:%s') AS server_time, message FROM events WHERE run_id = :run ORDER BY seq_no ASC");
    $stmt->execute([':run'=>$run]);
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($rows);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([]);
}

<?php
// save_event.php
global $pdo;
header('Content-Type: application/json; charset=utf-8');
require __DIR__ . '/db.php';

$body = file_get_contents('php://input');
$data = json_decode($body, true);
if (!$data) { echo json_encode(['status'=>'error','message'=>'Invalid json']); exit; }

$run = $data['run_id'] ?? null;
$seq = intval($data['seq_no'] ?? 0);
$client = $data['client_time'] ?? '';
$msg = $data['message'] ?? '';
$mode = 'immediate';

if (!$run || !$seq) { echo json_encode(['status'=>'error','message'=>'Missing fields']); exit; }

try {
    $stmt = $pdo->prepare("INSERT INTO events (run_id, seq_no, mode, client_time, server_time, message) VALUES (:run, :seq, :mode, :client, NOW(), :msg)");
    $stmt->execute([':run'=>$run, ':seq'=>$seq, ':mode'=>$mode, ':client'=>$client, ':msg'=>$msg]);
    echo json_encode(['status'=>'ok']);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['status'=>'error','message'=>$e->getMessage()]);
}

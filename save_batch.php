<?php
// save_batch.php
global $pdo;
header('Content-Type: application/json; charset=utf-8');
require __DIR__ . '/db.php';

$body = file_get_contents('php://input');
$data = json_decode($body, true);
if (!$data || !isset($data['run_id']) || !isset($data['events'])) {
    echo json_encode(['status'=>'error','message'=>'Invalid json']); exit;
}
$run = $data['run_id'];
$events = $data['events'];

try {
    $pdo->beginTransaction();
    $stmt = $pdo->prepare("INSERT INTO events (run_id, seq_no, mode, client_time, server_time, message) VALUES (:run, :seq, 'batch', :client, NOW(), :msg)");
    foreach ($events as $ev) {
        $stmt->execute([
            ':run' => $run,
            ':seq' => intval(isset($ev['seq_no']) ? $ev['seq_no'] : 0),
            ':client' => isset($ev['client_time']) ? $ev['client_time'] : '',
            ':msg' => isset($ev['message']) ? $ev['message'] : ''
        ]);
    }
    $pdo->commit();
    echo json_encode(['status'=>'ok','saved'=>count($events)]);
} catch (Exception $e) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    http_response_code(500);
    echo json_encode(['status'=>'error','message'=>$e->getMessage()]);
}

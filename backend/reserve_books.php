<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: sql100.infinityfree.com');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header("Content-Type: text/html; charset=UTF-8");
header("Content-Type: application/json; charset=UTF-8");


if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

include './db.php'; 

$data = json_decode(file_get_contents('php://input'), true);

if (!$data || !isset($data['user_id']) || !isset($data['items']) || !is_array($data['items'])) {
    echo json_encode([
        'success' => false,
        'message' => 'Տվյալները սխալ են փոխանցվել։'
    ]);
    exit;
}

$user_id = intval($data['user_id']);
$items = $data['items'];

if (empty($items)) {
    echo json_encode(['success' => false, 'message' => 'Զամբյուղը դատարկ է։']);
    exit;
}

$conn->begin_transaction();

try {
    $reservation_date = date('Y-m-d');
    $stmt = $conn->prepare("INSERT INTO reservations (user_id, book_id, reservation_date) VALUES (?, ?, ?)");

    foreach ($items as $item) {
        $book_id = intval($item['book_id']);
        $stmt->bind_param("iis", $user_id, $book_id, $reservation_date);
        $stmt->execute();
    }

    // Ջնջում ենք զամբյուղի պարունակությունը
    $deleteStmt = $conn->prepare("DELETE FROM cart WHERE user_id = ?");
    $deleteStmt->bind_param("i", $user_id);
    $deleteStmt->execute();

    $conn->commit();

    echo json_encode(['success' => true, 'message' => 'Գրքերը հաջողությամբ ամրագրվել են։']);
} catch (Exception $e) {
    $conn->rollback();
    echo json_encode(['success' => false, 'message' => 'Ամրագրման սխալ։']);
}

$conn->close();
?>

<?php
header("Access-Control-Allow-Origin: sql100.infinityfree.com");
header("Content-Type: application/json; charset=UTF-8");
header("Content-Type: text/html; charset=UTF-8");



include './db.php';

$user_id = $_GET['user_id'] ?? null;

if (!$user_id) {
    echo json_encode(["success" => false, "message" => "user_id չի փոխանցվել"]);
    exit;
}

try {
$stmt = $conn->prepare("
    SELECT books.*, reservations.reservation_date
    FROM reservations
    JOIN books ON reservations.book_id = books.id
    WHERE reservations.user_id = ?
");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();

    $reservations = [];
    while ($row = $result->fetch_assoc()) {
        $reservations[] = $row;
    }

    echo json_encode([
        "success" => true,
        "data" => $reservations
    ]);
} catch (Exception $e) {
    echo json_encode([
        "success" => false,
        "message" => "Տեղի ունեցավ սխալ տվյալների բեռնումիս։"
    ]);
}
?>

<?php
header("Access-Control-Allow-Origin: sql100.infinityfree.com");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");
header("Content-Type: text/html; charset=UTF-8");



if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include './db.php';

// Ստանում ենք բոլոր գրքերը
$query = "SELECT * FROM books ORDER BY id ASC";
$result = $conn->query($query);

if (!$result) {
    echo json_encode([
        "success" => false,
        "message" => "Սխալ՝ գրքերը ստանալիս",
        "error" => $conn->error
    ]);
    exit;
}

$books = [];
while ($row = $result->fetch_assoc()) {
    $books[] = $row;
}

echo json_encode([
    "success" => true,
    "books" => $books,
    "count" => count($books)
]);

$conn->close();
?>


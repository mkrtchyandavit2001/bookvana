<?php
header("Access-Control-Allow-Origin: sql100.infinityfree.com");
header("Access-Control-Allow-Headers: sql100.infinityfree.com");
header("Content-Type: application/json");
header("Content-Type: text/html; charset=UTF-8");
header("Content-Type: application/json; charset=UTF-8");


include "db.php";

if (!isset($_GET["user_id"])) {
    echo json_encode(["success" => false, "message" => "No user_id provided"]);
    exit;
}

$user_id = intval($_GET["user_id"]);

$query = $conn->prepare("SELECT id, name, email FROM users WHERE id = ?");
$query->bind_param("i", $user_id);
$query->execute();
$result = $query->get_result();

if ($result->num_rows == 0) {
    echo json_encode(["success" => false, "message" => "User not found"]);
    exit;
}

$user = $result->fetch_assoc();

echo json_encode([
    "success" => true,
    "data" => $user
]);

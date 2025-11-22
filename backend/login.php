<?php
session_start();

header("Access-Control-Allow-Origin: https://bookvanalibb.free.nf");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: text/html; charset=UTF-8");
header("Content-Type: application/json; charset=UTF-8");


if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(200);
  exit();
}


include './db.php';

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
  echo json_encode(["success" => false, "message" => "Տվյալներ չեն ստացվել"]);
  exit;
}

$email = $data["email"] ?? '';
$password = $data["password"] ?? '';

if (!$email || !$password) {
  echo json_encode(["success" => false, "message" => "Լրացրեք բոլոր դաշտերը"]);
  exit;
}

$query = $conn->prepare("SELECT * FROM users WHERE email = ?");
$query->bind_param("s", $email);
$query->execute();
$result = $query->get_result();
$user = $result->fetch_assoc();

// if ($user && password_verify($password, $user["password"])) {
if ($user && $password) {

  $_SESSION['user_id'] = $user['id'];
  $_SESSION['name'] = $user['name'];

  echo json_encode([
    "success" => true,
    "message" => "Մուտքը հաջող է",
    "user_id" => $user["id"],
    "name" => $user["name"]
  ]);
} else {
  echo json_encode(["success" => false, "message" => "Սխալ էլ․ փոստ կամ գաղտնաբառ"]);
}

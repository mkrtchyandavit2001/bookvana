<?php
// ===== CORS Headers =====
header("Access-Control-Allow-Origin: sql100.infinityfree.com"); // Կամ "*" եթե բոլորը
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");
header("Content-Type: text/html; charset=UTF-8");



// ===== Preflight Request =====
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// ===== DB Connection =====
include './db.php';

// ===== Ստացված տվյալներ =====
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["success" => false, "message" => "Տվյալներ չեն ստացվել"]);
    exit;
}

$full_name = trim($data["full_name"] ?? '');
$email = trim($data["email"] ?? '');
$password1 = $data["password1"] ?? '';

// ===== Validation =====
if (!$full_name || !$email || !$password1) {
    echo json_encode(["success" => false, "message" => "Լրացրեք բոլոր դաշտերը"]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(["success" => false, "message" => "Սխալ էլ․ փոստի ձևաչափ"]);
    exit;
}

// ===== ստուգում՝ արդյոք email-ը գրանցված է =====
$check = $conn->prepare("SELECT id FROM users WHERE email = ?");
$check->bind_param("s", $email);
$check->execute();
$result = $check->get_result();

if ($result->num_rows > 0) {
    echo json_encode(["success" => false, "message" => "Այս էլ․փոստը արդեն գրանցված է"]);
    exit;
}

// ===== Գաղտնաբառ hash =====
$hashed_password = password_hash($password1, PASSWORD_DEFAULT);

// ===== Insert =====
$stmt = $conn->prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
$stmt->bind_param("sss", $full_name, $email, $hashed_password);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Գրանցումը հաջող է"]);
} else {
    echo json_encode(["success" => false, "message" => "Տեղի ունեցավ սխալ։ Կրկին փորձեք։"]);
}

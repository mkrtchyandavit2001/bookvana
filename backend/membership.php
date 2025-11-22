<?php
header("Access-Control-Allow-Origin: sql100.infinityfree.com");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");
header("Content-Type: text/html; charset=UTF-8");



include "./db.php";

if ($conn->connect_error) {
  die(json_encode(["message" => "Database connection failed: " . $conn->connect_error]));
}

$data = json_decode(file_get_contents("php://input"), true);

if (
  isset($data["user_id"]) &&
  isset($data["plan_type"]) &&
  isset($data["plan_name"]) &&
  isset($data["price"]) &&
  isset($data["duration"]) &&
  isset($data["card_name"]) &&
  isset($data["card_number"]) &&
  isset($data["expiry_date"]) &&
  isset($data["cvv"])
) {
  $user_id = $conn->real_escape_string($data["user_id"]);
  $plan_type = $conn->real_escape_string($data["plan_type"]);
  $plan_name = $conn->real_escape_string($data["plan_name"]);
  $price = $conn->real_escape_string($data["price"]);
  $duration = $conn->real_escape_string($data["duration"]);
  $card_name = $conn->real_escape_string($data["card_name"]);
  $card_number = $conn->real_escape_string($data["card_number"]);
  $expiry_date = $conn->real_escape_string($data["expiry_date"]);
  $cvv = $conn->real_escape_string($data["cvv"]);
  $hashed_cvv = password_hash($cvv, PASSWORD_DEFAULT);

  $sql = "INSERT INTO membership (user_id, plan_type, plan_name, price, duration, card_name, card_number, expiry_date, cvv)
          VALUES ('$user_id', '$plan_type', '$plan_name', '$price', '$duration', '$card_name', '$card_number', '$expiry_date', '$hashed_cvv')";


  if ($conn->query($sql)) {
    echo json_encode(["message" => "Վճարումը հաջողությամբ պահպանվեց"]);
  } else {
    echo json_encode(["message" => "Սխալ տվյալների պահպանման ժամանակ: " . $conn->error]);
  }
} else {
  echo json_encode(["message" => "Անբավարար տվյալներ"]);
}

$conn->close();

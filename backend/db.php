<?php
//header("Access-Control-Allow-Origin: sql100.infinityfree.com");
header("Access-Control-Allow-Origin: https://bookvanalibb.free.nf");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");
header("Content-Type: text/html; charset=UTF-8");



$host = "sql100.infinityfree.com";
$user = "if0_40454807";
$pass = "e2T0BXjX6Qu";
$dbname = "if0_40454807_bookvana";
$port = 3306;

$conn = new mysqli($host, $user, $pass, $dbname, $port);

if ($conn->connect_error) {
  die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}


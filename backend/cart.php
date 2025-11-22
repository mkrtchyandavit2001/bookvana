<?php
session_start();

header("Access-Control-Allow-Origin: sql100.infinityfree.com" );
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");
header("Content-Type: text/html; charset=UTF-8");



if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    // Preflight request
    http_response_code(200);
    exit();
}

include './db.php'; // պետք է `$conn` mysqli connection

$method = $_SERVER['REQUEST_METHOD'];

/**
 * Helper - send JSON and exit
 */
function send_json($payload, $code = 200) {
    http_response_code($code);
    echo json_encode($payload);
    exit();
}

/**
 * GET: վերադարձնում ենք օգտչի զամբյուղը
 * Պարամետր: user_id (query string)
 * Վերադարձ՝ { success: true, data: [ { book fields..., type, cart_id }, ... ] }
 */
if ($method === 'GET') {
    if (!isset($_GET['user_id'])) {
        send_json(["success" => false, "message" => "user_id չի փոխանցվել"], 400);
    }

    $user_id = intval($_GET['user_id']);

    $sql = "SELECT books.*, cart.type AS type, cart.id AS cart_id
            FROM cart
            JOIN books ON cart.book_id = books.id
            WHERE cart.user_id = ?";

    if ($stmt = $conn->prepare($sql)) {
        $stmt->bind_param("i", $user_id);
        $stmt->execute();
        $res = $stmt->get_result();

        $rows = [];
        while ($row = $res->fetch_assoc()) {
            $rows[] = $row;
        }

        send_json(["success" => true, "data" => $rows]);
    } else {
        send_json(["success" => false, "message" => "SQL պատրաստման սխալ: " . $conn->error], 500);
    }
}


elseif ($method === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    if (!is_array($data)) {
        send_json(["success" => false, "message" => "Չի փոխանցվել JSON կամ ֆորմատը սխալ է"], 400);
    }

    if (!isset($data['user_id'], $data['book_id'], $data['type'])) {
        send_json(["success" => false, "message" => "Պահանջվող դաշտերը պահականում են: user_id, book_id, type"], 400);
    }

    $user_id = intval($data['user_id']);
    $book_id = intval($data['book_id']);
    $type = $conn->real_escape_string($data['type']); 

    $check_sql = "SELECT id FROM cart WHERE user_id = ? AND book_id = ?";
    if ($check_stmt = $conn->prepare($check_sql)) {
        $check_stmt->bind_param("ii", $user_id, $book_id);
        $check_stmt->execute();
        $check_res = $check_stmt->get_result();
        if ($check_res->num_rows > 0) {
            send_json(["success" => false, "message" => "Այս գիրքը արդեն զամբյուղում է"], 409);
        }
    } else {
        send_json(["success" => false, "message" => "SQL ստուգման սխալ: " . $conn->error], 500);
    }

    $insert_sql = "INSERT INTO cart (user_id, book_id, type, created_at) VALUES (?, ?, ?, NOW())";
    if ($insert_stmt = $conn->prepare($insert_sql)) {
        $insert_stmt->bind_param("iis", $user_id, $book_id, $type);
        if ($insert_stmt->execute()) {
            $new_cart_id = $conn->insert_id;
            send_json(["success" => true, "message" => "Գիրքը ավելացվեց զամբյուղում", "cart_id" => $new_cart_id], 201);
        } else {
            send_json(["success" => false, "message" => "INSERT սխալ: " . $insert_stmt->error], 500);
        }
    } else {
        send_json(["success" => false, "message" => "SQL insert-ի պատրաստման սխալ: " . $conn->error], 500);
    }
}


elseif ($method === 'DELETE') {
    $data = json_decode(file_get_contents("php://input"), true);
    if (!is_array($data)) {
        parse_str(file_get_contents("php://input"), $data);
    }

    if (!isset($data['cart_id'])) {
        send_json(["success" => false, "message" => "cart_id չի փոխանցվել"], 400);
    }

    $cart_id = intval($data['cart_id']);

    if (isset($data['user_id'])) {
        $user_id = intval($data['user_id']);
        $del_sql = "DELETE FROM cart WHERE id = ? AND user_id = ?";
        if ($del_stmt = $conn->prepare($del_sql)) {
            $del_stmt->bind_param("ii", $cart_id, $user_id);
            if ($del_stmt->execute()) {
                if ($del_stmt->affected_rows > 0) {
                    send_json(["success" => true, "message" => "Գիրքը հեռացվեց զամբյուղից"]);
                } else {
                    send_json(["success" => false, "message" => "Չհաջողվեց գտնել կամ ջնջել գրառումը"], 404);
                }
            } else {
                send_json(["success" => false, "message" => "DELETE սխալ: " . $del_stmt->error], 500);
            }
        } else {
            send_json(["success" => false, "message" => "SQL delete-ի պատրաստման սխալ: " . $conn->error], 500);
        }
    } else {
        $del_sql = "DELETE FROM cart WHERE id = ?";
        if ($del_stmt = $conn->prepare($del_sql)) {
            $del_stmt->bind_param("i", $cart_id);
            if ($del_stmt->execute()) {
                if ($del_stmt->affected_rows > 0) {
                    send_json(["success" => true, "message" => "Գիրքը հեռացվեց զամբյուղից"]);
                } else {
                    send_json(["success" => false, "message" => "Չհաջողվեց գտնել կամ ջնջել գրառումը"], 404);
                }
            } else {
                send_json(["success" => false, "message" => "DELETE սխալ: " . $del_stmt->error], 500);
            }
        } else {
            send_json(["success" => false, "message" => "SQL delete-ի պատրաստման սխալ: " . $conn->error], 500);
        }
    }
} else {
    send_json(["success" => false, "message" => "Թույլատրելի են միայն GET, POST, DELETE, OPTIONS"], 405);
}

$conn->close();
?>

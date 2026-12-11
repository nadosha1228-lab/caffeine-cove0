<?php
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode([
        "success" => false,
        "message" => "Method not allowed."
    ]);
    exit;
}

require_once "db.php";

$name = trim($_POST["name"] ?? "");
$email = trim($_POST["email"] ?? "");
$persons = (int) ($_POST["persons"] ?? 0);
$date = trim($_POST["date"] ?? "");
$time = trim($_POST["time"] ?? "");
$message = trim($_POST["message"] ?? "");

if (
    $name === "" ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    $persons < 1 ||
    $persons > 20 ||
    $date === "" ||
    $time === ""
) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Please enter valid details in all required fields."
    ]);
    exit;
}

$stmt = $conn->prepare(
    "INSERT INTO reservations (customer_name, email, persons, reservation_date, reservation_time, message)
     VALUES (?, ?, ?, ?, ?, ?)"
);

if (!$stmt) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Failed to prepare statement."
    ]);
    exit;
}

$stmt->bind_param("ssisss", $name, $email, $persons, $date, $time, $message);

if ($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "message" => "Your table has been reserved successfully!"
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Could not save your reservation. Please try again."
    ]);
}

$stmt->close();
$conn->close();
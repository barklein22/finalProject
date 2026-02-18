<?php
require_once 'includes/db_connect.php';

header('Content-Type: application/json');
$input = json_decode(file_get_contents('php://input'), true);

if (isset($input['name'], $input['email'], $input['password'], $input['phone'])) {
    $name = $conn->real_escape_string($input['name']);
    $email = $conn->real_escape_string($input['email']);
    $phone = $conn->real_escape_string($input['phone']);
    $password = $input['password'];

    $check = $conn->query("SELECT id FROM users WHERE email = '$email'");
    if ($check->num_rows > 0) {
        echo json_encode(["success" => false, "message" => "אימייל זה כבר קיים במערכת"]);
    } else {
        $hashed = password_hash($password, PASSWORD_DEFAULT);
        $sql = "INSERT INTO users (full_name, email, phone, password) VALUES ('$name', '$email', '$phone', '$hashed')";

        if ($conn->query($sql) === TRUE) {
            echo json_encode(["success" => true, "message" => "נרשמת בהצלחה!"]);
        } else {
            echo json_encode(["success" => false, "message" => "שגיאה: " . $conn->error]);
        }
    }
} else {
    echo json_encode(["success" => false, "message" => "חסרים נתונים"]);
}
$conn->close();
?>
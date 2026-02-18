<?php
// הגדרת נתיב לקובץ החיבור שנמצא בתוך תיקיית includes
require_once 'includes/db_connect.php';
session_start();

// הגדרת כותרות כדי שהדפדפן ידע שמדובר ב-JSON
header('Content-Type: application/json');

// קבלת הנתונים שנשלחו מה-fetch ב-JavaScript
$input = json_decode(file_get_contents('php://input'), true);

if (isset($input['email'], $input['password'])) {
    // ניקוי נתונים למניעת הזרקות SQL
    $email = $conn->real_escape_string($input['email']);
    $password = $input['password'];

    // שליפת המשתמש לפי אימייל
    $sql = "SELECT id, full_name, password FROM users WHERE email = '$email'";
    $result = $conn->query($sql);

    if ($result && $result->num_rows > 0) {
        $row = $result->fetch_assoc();
        
        // אימות הסיסמה מול ההצפנה (password_hash) בבסיס הנתונים
        if (password_verify($password, $row['password'])) {
            
            // יצירת סשן בשרת ליתר ביטחון
            $_SESSION['user_id'] = $row['id'];
            $_SESSION['user_name'] = $row['full_name'];

            // החזרת תשובה חיובית ל-JavaScript
            echo json_encode([
                "success" => true, 
                "message" => "התחברת בהצלחה!",
                "user" => [
                    "name" => $row['full_name'],
                    "email" => $email
                ]
            ]);
        } else {
            echo json_encode(["success" => false, "message" => "סיסמה שגויה"]);
        }
    } else {
        echo json_encode(["success" => false, "message" => "משתמש לא נמצא"]);
    }
} else {
    echo json_encode(["success" => false, "message" => "חסרים נתונים בבקשה"]);
}

$conn->close();
?>
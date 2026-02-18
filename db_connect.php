<?php
// פרטי החיבור למסד הנתונים
$servername = "localhost";
$username = "barkl2_admin";   // שם המשתמש המלא כולל הקידומת של השרת
$password = '&RktSt=v}1e6JL5a'; // הסיסמה שסיפקת
$dbname = "barkl2_gym";       // שם מסד הנתונים כפי שמופיע ב-cPanel

// יצירת החיבור למסד הנתונים
$conn = new mysqli($servername, $username, $password, $dbname);

// בדיקת תקינות החיבור
if ($conn->connect_error) {
    // החזרת שגיאה בפורמט JSON כדי שה-JavaScript יוכל להציג אותה במידת הצורך
    die(json_encode([
        "success" => false, 
        "message" => "Connection failed: " . $conn->connect_error
    ]));
}

// הגדרת קידוד לתמיכה מלאה בעברית
$conn->set_charset("utf8");

// הקובץ מסתיים כאן ללא תגית סגירה של PHP כדי למנוע רווחים מיותרים ב-JSON
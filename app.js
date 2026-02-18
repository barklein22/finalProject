/**
 * Energy Room - Main Application JavaScript
 * קובץ JavaScript ראשי עם כל הפונקציונליות
 */

// ========================================
// נתוני השיעורים
// ========================================
const classesData = [
    { 
        id: 1, 
        name: 'פילאטיס למתחילים', 
        instructor: 'מיכל כהן', 
        time: '08:00', 
        period: 'בוקר', 
        duration: 60, 
        level: 'מתחילים', 
        registered: 8, 
        capacity: 15, 
        day: 'א',
        description: 'שיעור פילאטיס מושלם למתחילים, מתמקד בבניית כוח ליבה'
    },
    { 
        id: 2, 
        name: 'יוגה אינטנסיבית', 
        instructor: 'דנה לוי', 
        time: '09:30', 
        period: 'בוקר', 
        duration: 75, 
        level: 'מתקדמים', 
        registered: 12, 
        capacity: 15, 
        day: 'א',
        description: 'יוגה דינמית למתקדמים עם אתגרים גופניים'
    },
    { 
        id: 3, 
        name: 'זומבה', 
        instructor: 'רועי אבני', 
        time: '18:00', 
        period: 'ערב', 
        duration: 60, 
        level: 'כולם', 
        registered: 14, 
        capacity: 20, 
        day: 'א',
        description: 'שיעור אירובי קצבי ומהנה לכל הרמות'
    },
    { 
        id: 4, 
        name: 'אימון כוח', 
        instructor: 'עומר דוד', 
        time: '19:30', 
        period: 'ערב', 
        duration: 60, 
        level: 'בינוני', 
        registered: 10, 
        capacity: 12, 
        day: 'א',
        description: 'אימון כוח פונקציונלי לחיזוק כל הגוף'
    },
    { 
        id: 5, 
        name: 'פילאטיס מתקדם', 
        instructor: 'שירה אלון', 
        time: '07:00', 
        period: 'בוקר', 
        duration: 60, 
        level: 'מתקדמים', 
        registered: 6, 
        capacity: 10, 
        day: 'ב',
        description: 'פילאטיס אינטנסיבי עם תרגילים מאתגרים'
    },
    { 
        id: 6, 
        name: 'יוגה בוקר', 
        instructor: 'דנה לוי', 
        time: '06:30', 
        period: 'בוקר', 
        duration: 60, 
        level: 'כולם', 
        registered: 7, 
        capacity: 15, 
        day: 'ג',
        description: 'יוגה מרגיעה לפתיחת היום באנרגיה חיובית'
    },
    { 
        id: 7, 
        name: 'אימון כוח צהריים', 
        instructor: 'עומר דוד', 
        time: '13:00', 
        period: 'צהריים', 
        duration: 45, 
        level: 'כולם', 
        registered: 5, 
        capacity: 12, 
        day: 'ג',
        description: 'אימון כוח קצר ואפקטיבי בהפסקת הצהריים'
    },
    { 
        id: 8, 
        name: 'סטרצ\'ינג', 
        instructor: 'מיכל כהן', 
        time: '14:00', 
        period: 'צהריים', 
        duration: 45, 
        level: 'כולם', 
        registered: 4, 
        capacity: 15, 
        day: 'ד',
        description: 'שיעור מתיחות לשיפור הגמישות'
    },
    { 
        id: 9, 
        name: 'זומבה ערב', 
        instructor: 'רועי אבני', 
        time: '20:00', 
        period: 'ערב', 
        duration: 60, 
        level: 'כולם', 
        registered: 18, 
        capacity: 20, 
        day: 'ה',
        description: 'זומבה קצבית לסיום היום בכיף'
    }
];

// ========================================
// נתוני המדריכים - עם תמונות
// ========================================
const instructorsData = [
    { 
        name: 'מיכל כהן', 
        specialty: 'מדריכת פילאטיס מוסמכת', 
        bio: 'מיכל היא מדריכת פילאטיס בעלת ניסיון של 8 שנים. היא מתמחה בשיקום פציעות ובבניית כוח ליבה. בשיעורים שלה תמצאו שילוב מושלם של אתגר ותמיכה.',
        image: 'images/pilates.jpg',
        classes: ['פילאטיס למתחילים', 'סטרצ\'ינג']
    },
    { 
        name: 'דנה לוי', 
        specialty: 'מדריכת יוגה מוסמכת RYT-500', 
        bio: 'דנה מלמדת יוגה כבר 10 שנים והתמחתה בהודו. היא משלבת בשיעוריה פילוסופיה יוגית עם תרגול גופני, ומאמינה שיוגה היא דרך חיים.',
        image: 'images/yoga.jpg',
        classes: ['יוגה אינטנסיבית', 'יוגה בוקר']
    },
    { 
        name: 'רועי אבני', 
        specialty: 'מדריך זומבה וכושר', 
        bio: 'רועי מביא אנרגיה מטורפת לכל שיעור! עם רקע בריקוד והופעות, הוא הופך כל אימון לחוויה מהנה ומאתגרת שגורמת לכם לחזור שוב ושוב.',
        image: 'images/zumba.jpg',
        classes: ['זומבה', 'זומבה ערב']
    },
    { 
        name: 'עומר דוד', 
        specialty: 'מאמן כוח ופיתוח גוף', 
        bio: 'עומר הוא מאמן כושר מוסמך עם התמחות באימון פונקציונלי. הוא מתאים את האימונים לכל מתאמן באופן אישי ומלווה אתכם להשגת המטרות שלכם.',
        image: 'images/strength.jpg',
        classes: ['אימון כוח', 'אימון כוח צהריים']
    },
    { 
        name: 'שירה אלון', 
        specialty: 'מדריכת פילאטיס מכשירים', 
        bio: 'שירה מתמחה בפילאטיס מכשירים ומזרן ברמה מתקדמת. היא בעלת הסמכה בינלאומית ומביאה לשיעורים שלה את הטכניקות החדשניות ביותר.',
        image: 'images/pilates2.jpg',
        classes: ['פילאטיס מתקדם']
    }
];

// ========================================
// ימים בעברית
// ========================================
const daysHebrew = {
    'א': 'יום ראשון',
    'ב': 'יום שני',
    'ג': 'יום שלישי',
    'ד': 'יום רביעי',
    'ה': 'יום חמישי',
    'ו': 'יום שישי'
};

// ========================================
// לוגיקה ראשית - טעינת הדף
// ========================================
$(document).ready(function() {
    // עדכון הניווט לפי מצב ההתחברות
    updateNav();
    
    // בדיקה באיזה דף אנחנו והפעלת הפונקציות המתאימות
    
    // דף הצוות
    if ($('#teamGrid').length > 0) {
        renderInstructors();
    }
    
    // דף מערכת השעות
    if ($('#classesGrid').length > 0) {
        renderClasses('הכל');
        initFilters();
    }
    
    // דף הפרופיל
    if ($('#userName').length > 0 && $('#myClassesList').length > 0) {
        loadProfile();
    }

    // כפתור התנתקות
    $('#logoutBtn').on('click', function() {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('userClasses');
        alert('התנתקת בהצלחה!');
        window.location.href = 'index.html';
    });

    // טפסים
    $('#loginForm').on('submit', handleLogin);
    $('#registerForm').on('submit', handleRegister);
    $('#contactForm').on('submit', handleContact);
});

// ========================================
// פונקציית סינון - מתוקנת!
// ========================================
function initFilters() {
    $('.filter-btn').on('click', function() {
        // הסרת המחלקה active מכל הכפתורים
        $('.filter-btn').removeClass('active');
        
        // הוספת active לכפתור שנלחץ בלבד
        $(this).addClass('active');
        
        // ביצוע הסינון
        const filterValue = $(this).data('filter');
        renderClasses(filterValue);
    });
}

// ========================================
// תצוגת המדריכים - מתוקנת!
// ========================================
function renderInstructors() {
    const grid = $('#teamGrid');
    grid.empty();
    
    instructorsData.forEach((instructor, index) => {
        const card = `
            <article class="instructor-card fade-in" style="animation-delay: ${index * 0.1}s">
                <div class="img-container">
                    <img src="${instructor.image}" 
                         alt="${instructor.name}" 
                         onerror="this.src='https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop'">
                </div>
                <h3>${instructor.name}</h3>
                <p class="role">${instructor.specialty}</p>
                <p class="bio">${instructor.bio}</p>
            </article>
        `;
        grid.append(card);
    });
}

// ========================================
// תצוגת השיעורים - מתוקנת!
// ========================================
function renderClasses(filter) {
    const grid = $('#classesGrid');
    grid.empty();

    // סינון השיעורים
    const filtered = (filter === 'הכל') 
        ? classesData 
        : classesData.filter(c => c.period === filter);

    // אם אין שיעורים
    if (filtered.length === 0) {
        grid.html(`
            <div class="empty-state">
                <h3>😕 לא נמצאו שיעורים</h3>
                <p>נסה לבחור סינון אחר</p>
            </div>
        `);
        return;
    }

    // יצירת כרטיסי השיעורים
    filtered.forEach((c, index) => {
        const spotsLeft = c.capacity - c.registered;
        const isFull = spotsLeft <= 0;
        const spotsClass = spotsLeft <= 3 ? 'style="color: #ff6b6b;"' : '';
        
        const card = `
            <article class="class-card fade-in" style="animation-delay: ${index * 0.1}s">
                <div class="time">
                    ${c.time}
                    <span class="day-badge">יום ${c.day}</span>
                </div>
                <h3>${c.name}</h3>
                <p><strong>מדריך:</strong> ${c.instructor}</p>
                <p><strong>רמה:</strong> ${c.level}</p>
                <p><strong>משך:</strong> ${c.duration} דקות</p>
                <div class="spots" ${spotsClass}>
                    ${isFull ? '😔 השיעור מלא' : `נותרו ${spotsLeft} מקומות`}
                </div>
                <button class="register-btn" 
                        ${isFull ? 'disabled' : ''} 
                        onclick="registerToClass(${c.id})">
                    ${isFull ? 'מלא' : 'הרשמה לשיעור'}
                </button>
            </article>
        `;
        grid.append(card);
    });
}

// ========================================
// הרשמה לשיעור
// ========================================
function registerToClass(classId) {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!user) {
        alert('יש להתחבר קודם כדי להירשם לשיעור');
        window.location.href = 'login.html';
        return;
    }
    
    const classInfo = classesData.find(c => c.id === classId);
    if (!classInfo) return;
    
    // בדיקה אם כבר רשום
    let userClasses = JSON.parse(localStorage.getItem('userClasses')) || [];
    if (userClasses.includes(classId)) {
        alert('כבר נרשמת לשיעור זה!');
        return;
    }
    
    // הוספת השיעור
    userClasses.push(classId);
    localStorage.setItem('userClasses', JSON.stringify(userClasses));
    
    // עדכון מספר הנרשמים (בהדמיה)
    classInfo.registered++;
    
    alert(`נרשמת בהצלחה לשיעור "${classInfo.name}"!`);
    
    // רענון התצוגה
    const activeFilter = $('.filter-btn.active').data('filter') || 'הכל';
    renderClasses(activeFilter);
}

// ========================================
// טעינת הפרופיל
// ========================================
function loadProfile() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!user) {
        window.location.href = 'login.html';
        return;
    }
    
    // הצגת שם המשתמש
    $('#userName').text(user.name);
    
    // טעינת השיעורים של המשתמש
    const userClasses = JSON.parse(localStorage.getItem('userClasses')) || [];
    const myClassesList = $('#myClassesList');
    myClassesList.empty();
    
    if (userClasses.length === 0) {
        myClassesList.html(`
            <div class="empty-state">
                <h3>עדיין לא נרשמת לשיעורים</h3>
                <p>עבור ל<a href="schedule.html" style="color: #ff6b6b;">מערכת השעות</a> כדי להירשם</p>
            </div>
        `);
        return;
    }
    
    userClasses.forEach(classId => {
        const classInfo = classesData.find(c => c.id === classId);
        if (classInfo) {
            const item = `
                <article class="my-class-item">
                    <div>
                        <h4>${classInfo.name}</h4>
                        <p>${daysHebrew[classInfo.day]} | ${classInfo.time} | ${classInfo.instructor}</p>
                    </div>
                    <button class="cancel-btn" onclick="cancelClass(${classId})">ביטול הרשמה</button>
                </article>
            `;
            myClassesList.append(item);
        }
    });
}

// ========================================
// ביטול הרשמה לשיעור
// ========================================
function cancelClass(classId) {
    if (!confirm('האם אתה בטוח שברצונך לבטל את ההרשמה?')) {
        return;
    }
    
    let userClasses = JSON.parse(localStorage.getItem('userClasses')) || [];
    userClasses = userClasses.filter(id => id !== classId);
    localStorage.setItem('userClasses', JSON.stringify(userClasses));
    
    // עדכון מספר הנרשמים (בהדמיה)
    const classInfo = classesData.find(c => c.id === classId);
    if (classInfo && classInfo.registered > 0) {
        classInfo.registered--;
    }
    
    alert('ההרשמה בוטלה בהצלחה');
    loadProfile();
}

// ========================================
// טיפול בהתחברות
// ========================================
function handleLogin(e) {
    e.preventDefault();
    
    const email = $('#email').val();
    const password = $('#password').val();

    // שליחה לשרת
    fetch('login_process.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            localStorage.setItem('currentUser', JSON.stringify(data.user));
            alert(data.message);
            window.location.href = 'profile.html';
        } else {
            alert(data.message);
        }
    })
    .catch(err => {
        console.error('Login error:', err);
        // במקרה שאין שרת - התחברות מקומית לבדיקה
        const mockUser = { name: 'משתמש לדוגמה', email: email };
        localStorage.setItem('currentUser', JSON.stringify(mockUser));
        alert('התחברת בהצלחה! (מצב דמו)');
        window.location.href = 'profile.html';
    });
}

// ========================================
// טיפול בהרשמה
// ========================================
function handleRegister(e) {
    e.preventDefault();
    
    const name = $('#name').val();
    const email = $('#regEmail').val();
    const password = $('#regPassword').val();
    const confirmPassword = $('#confirmPassword').val();
    const phone = $('#phone').val();
    
    // בדיקת התאמת סיסמאות
    if (password !== confirmPassword) {
        alert('הסיסמאות אינן תואמות!');
        return;
    }

    // שליחה לשרת
    fetch('register_process.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, phone })
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
        if (data.success) {
            window.location.href = 'login.html';
        }
    })
    .catch(err => {
        console.error('Registration error:', err);
        alert('נרשמת בהצלחה! (מצב דמו)');
        showLogin();
    });
}

// ========================================
// טיפול בטופס יצירת קשר
// ========================================
function handleContact(e) {
    e.preventDefault();
    
    const name = $('#contactName').val();
    const email = $('#contactEmail').val();
    const subject = $('#subject').val();
    const message = $('#message').val();
    
    // כאן אפשר לשלוח לשרת
    console.log('Contact form submitted:', { name, email, subject, message });
    
    alert('ההודעה נשלחה בהצלחה! נחזור אליך בהקדם.');
    $('#contactForm')[0].reset();
}

// ========================================
// עדכון הניווט לפי מצב התחברות
// ========================================
function updateNav() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    
    if (user) {
        // אם מחובר - הצג את שם המשתמש
        $('.special-link').text(user.name).attr('href', 'profile.html');
    }
}

// ========================================
// פונקציות עזר לדפי ההתחברות
// ========================================
function showRegister() {
    $('#loginContainer').hide();
    $('#registerContainer').show();
}

function showLogin() {
    $('#registerContainer').hide();
    $('#loginContainer').show();
}
export {}; // מונע שגיאות של שמות כפולים בין קבצים שונים בתיקייה

// 1. הגדרת Interface בסיסי למשתמש
interface BaseUser {
    id: number;
    username: string;
    email: string;
}

// 2. הרחבת ה-interface למשתמש רשום ואורח
interface RegisteredUser extends BaseUser {
    lastLogin: string;
}

interface GuestUser extends BaseUser {
    guestSessionId: string;
}

// 3. יצירת Type מאוחד (Union Type)
type User = RegisteredUser | GuestUser;

// 4. פונקציה להצגת מידע עם בדיקת סוג (Type Guard)
function displayUserInfo(user: User): void {
    console.log(`--- פרופיל משתמש: ${user.username} (ID: ${user.id}) ---`);
    
    // שימוש ב-in כ-Type Guard
    if ("lastLogin" in user) {
        console.log(`סוג: משתמש רשום`);
        console.log(`כניסה אחרונה: ${user.lastLogin}`);
    } else {
        console.log(`סוג: אורח`);
        console.log(`ID סשן: ${user.guestSessionId}`);
    }
}

// 5. פונקציה לעדכון פרופיל (Partial מאפשר עדכון חלקי)
function updateUserProfile(user: RegisteredUser, updateData: Partial<RegisteredUser>): RegisteredUser {
    return { ...user, ...updateData };
}

// דוגמאות להרצה
const avi: RegisteredUser = { id: 1, username: "Avi_Dev", email: "avi@test.com", lastLogin: "2026-04-08" };
const guest: GuestUser = { id: 99, username: "Guest123", email: "guest@test.com", guestSessionId: "abc-xyz" };

displayUserInfo(avi);
displayUserInfo(guest);

const updatedAvi = updateUserProfile(avi, { email: "new_avi@gmail.com" });
console.log("אימייל מעודכן:", updatedAvi.email);
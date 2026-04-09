import { useState } from 'react';

// --- 1. הגדרות (ניהול ספרים) ---
export enum Genre {
  Fiction = "Fiction",
  NonFiction = "NonFiction",
  Biography = "Biography",
  ScienceFiction = "ScienceFiction",
  Fantasy = "Fantasy"
}

export type Book = {
  title: string;
  author: string;
  publishedDate: string;
  available: boolean;
  genre: Genre;
};

// --- 2. הגדרות (ניהול משתמשים) ---
interface BaseUser {
  id: number;
  username: string;
  email: string;
}

interface GuestUser extends BaseUser {
  type: 'guest';
  guestSessionId: string;
}

interface RegisteredUser extends BaseUser {
  type: 'registered';
  profile: string;
  lastLogin: string;
}

type User = GuestUser | RegisteredUser;

export default function App() {
  // --- States לניהול הנתונים ---
  const [library, setLibrary] = useState<Book[]>([
    { title: "The Hobbit", author: "J.R.R. Tolkien", publishedDate: "1937", available: true, genre: Genre.Fantasy }
  ]);
  
  const [users, setUsers] = useState<User[]>([
    { id: 1, username: "אבי המנהל", email: "admin@test.com", type: 'registered', profile: "מפתח Fullstack", lastLogin: "08/04/2026" }
  ]);

  // --- States לניהול ה-Input (טפסים) ---
  const [bookInput, setBookInput] = useState("");
  const [userInput, setUserInput] = useState("");
  const [userTypeInput, setUserTypeInput] = useState<'guest' | 'registered'>('registered');

  // --- פונקציות המשימה (מיושמות בתוך React) ---

  // addBook: מוסיפה ספר למערך ומעדכנת את ה-State
  const addBook = (currentLibrary: Book[], newBook: Book): Book[] => {
    const updated = [...currentLibrary, newBook];
    setLibrary(updated);
    return updated;
  };

  // updateAvailability: עדכון זמינות לפי כותרת
  const updateAvailability = (title: string, available: boolean) => {
    setLibrary(library.map(b => b.title === title ? { ...b, available } : b));
  };

  // displayUserInfo: הצגת מידע מורחב (Type Guard)
  const displayUserInfo = (user: User) => {
    const info = user.type === 'guest' ? `סשן אורח: ${user.guestSessionId}` : `פרופיל: ${user.profile}`;
    alert(`שם משתמש: ${user.username}\n${info}`);
  };

  // updateUserProfile: עדכון פרופיל לרשומים בלבד (Object update)
  const updateUserProfile = (user: User, updateData: { profile: string }) => {
    if (user.type === 'registered') {
      setUsers(users.map(u => u.id === user.id ? { ...u, profile: updateData.profile } : u));
    }
  };

  // לוגיקת הוספת ספר מהממשק
  const handleAddBook = () => {
    if (!bookInput) return;
    addBook(library, {
      title: bookInput,
      author: "סופר חדש",
      publishedDate: "2026",
      available: true,
      genre: Genre.Fiction
    });
    setBookInput("");
  };

  // לוגיקת הוספת משתמש מהממשק
  const handleAddUser = () => {
    if (!userInput) return;
    const id = Date.now();
    const newUser: User = userTypeInput === 'guest'
      ? { id, username: userInput, email: "g@test.com", type: 'guest', guestSessionId: `session-${id}` }
      : { id, username: userInput, email: "r@test.com", type: 'registered', profile: "פרופיל חדש", lastLogin: "היום" };
    setUsers([...users, newUser]);
    setUserInput("");
  };

  return (
    <div style={{ padding: '30px', direction: 'rtl', textAlign: 'right', fontFamily: 'Arial, sans-serif', backgroundColor: '#fcfcfc', minHeight: '100vh' }}>
      
      {/* כותרת חדשה, נקייה ומקצועית - בלי המילה "מתקדמת" ובלי סימן */}
      <h1 style={{ color: '#2c3e50', textAlign: 'center', margin: '20px 0 40px', fontWeight: 'bold' }}>
        מרכז ניהול ספרייה ומשתמשים
      </h1>

      {/* אזור הטפסים להוספת נתונים */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '40px' }}>
        
        {/* טופס הוספת ספר */}
        <div style={{ background: '#fff', padding: '25px', borderRadius: '15px', border: '1px solid #ddd', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ color: '#27ae60', marginBottom: '15px' }}>📖 הוספת ספר חדש</h3>
          <input 
            value={bookInput} 
            onChange={(e) => setBookInput(e.target.value)} 
            placeholder="הכנס שם ספר..."
            style={{ padding: '12px', width: '70%', borderRadius: '5px', border: '1px solid #ddd' }}
          />
          <button onClick={handleAddBook} style={{ padding: '12px 20px', marginRight: '10px', background: '#27ae60', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>הוסף</button>
        </div>

        {/* טופס הוספת משתמש */}
        <div style={{ background: '#fff', padding: '25px', borderRadius: '15px', border: '1px solid #ddd', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ color: '#2980b9', marginBottom: '15px' }}>👤 הוספת משתמש חדש</h3>
          <input 
            value={userInput} 
            onChange={(e) => setUserInput(e.target.value)} 
            placeholder="שם משתמש..."
            style={{ padding: '12px', width: '45%', borderRadius: '5px', border: '1px solid #ddd' }}
          />
          <select value={userTypeInput} onChange={(e) => setUserTypeInput(e.target.value as any)} style={{ padding: '12px', marginRight: '5px', borderRadius: '5px', border: '1px solid #ddd' }}>
            <option value="registered">רשום</option>
            <option value="guest">אורח</option>
          </select>
          <button onClick={handleAddUser} style={{ padding: '12px 20px', marginRight: '5px', background: '#2980b9', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>הוסף</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        
        {/* רשימת ספרים ותצוגת סטטוס */}
        <section style={{ background: '#fff', padding: '25px', borderRadius: '15px', border: '1px solid #eee' }}>
          <h2 style={{ color: '#333', borderBottom: '2px solid #27ae60', paddingBottom: '10px' }}>📚 רשימת ספרים במערכת</h2>
          {library.map((b, i) => (
            <div key={i} style={{ borderBottom: '1px solid #eee', padding: '15px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ fontSize: '1.1em' }}>{b.title}</strong> <br />
                <small style={{ color: '#666' }}>{b.genre} | {b.available ? "✅ זמין" : "❌ מושאל"}</small>
              </div>
              <button onClick={() => updateAvailability(b.title, !b.available)} style={{ fontSize: '0.9em', padding: '5px 10px', cursor: 'pointer' }}>שנה זמינות</button>
            </div>
          ))}
        </section>

        {/* רשימת משתמשים וניהול פרופילים */}
        <section style={{ background: '#fff', padding: '25px', borderRadius: '15px', border: '1px solid #eee' }}>
          <h2 style={{ color: '#333', borderBottom: '2px solid #2980b9', paddingBottom: '10px' }}>👥 רשימת משתמשים רשומים ואורחים</h2>
          {users.map(u => (
            <div key={u.id} style={{ borderBottom: '1px solid #eee', padding: '15px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '1.1em' }}>{u.username} ({u.type === 'registered' ? 'רשום' : 'אורח'})</strong>
                <button onClick={() => displayUserInfo(u)} style={{ cursor: 'pointer' }}>ℹ️ הצג פרטים</button>
              </div>
              
              {/* displayUserInfo & updateUserProfile לוגיקה */}
              {u.type === 'registered' && (
                <div style={{ marginTop: '10px', background: '#f9f9f9', padding: '10px', borderRadius: '8px' }}>
                  <small style={{ color: '#2c3e50', display: 'block' }}>פרופיל: {u.profile}</small>
                  <button onClick={() => {
                    const p = prompt("הזן תיאור פרופיל חדש:");
                    if(p) updateUserProfile(u, { profile: p });
                  }} style={{ fontSize: '0.85em', marginTop: '8px', cursor: 'pointer' }}>📝 עדכן פרופיל משתמש</button>
                </div>
              )}
              {u.type === 'guest' && <small style={{ color: '#666', display: 'block', marginTop: '10px' }}>ID סשן: {u.guestSessionId}</small>}
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
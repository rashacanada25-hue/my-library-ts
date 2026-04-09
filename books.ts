export {}; 

// 2. הגדרת enum לז'אנרים
enum Genre {
    Fiction = "Fiction",
    NonFiction = "NonFiction",
    Biography = "Biography",
    ScienceFiction = "ScienceFiction",
    Fantasy = "Fantasy"
}

// 1. הגדרת Type של Book
type Book = {
    title: string;
    author: string;
    publishedDate: string;
    available: boolean;
    genre: Genre;
};

let library: Book[] = [];

// 3. פונקציה להוספת ספר חדש למערך
function addBook(bookList: Book[], newBook: Book): Book[] {
    return [...bookList, newBook];
}

// 4. פונקציה לחיפוש ספרים לפי ז'אנר
function searchByGenre(bookList: Book[], genre: Genre): Book[] {
    return bookList.filter(book => book.genre === genre);
}

// 5. פונקציה לעדכון זמינות ספר לפי כותרת
function updateAvailability(bookList: Book[], title: string, isAvailable: boolean): Book[] {
    return bookList.map(book => 
        book.title === title ? { ...book, available: isAvailable } : book
    );
}

// בדיקה ותיקון שגיאת undefined
const book1: Book = {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    publishedDate: "1937",
    available: true,
    genre: Genre.Fantasy
};

library = addBook(library, book1);
console.log("ספרי פנטזיה:", searchByGenre(library, Genre.Fantasy));

library = updateAvailability(library, "The Hobbit", false);

// שימוש ב-? (Optional Chaining) כדי למנוע את שגיאת הטרמינל שראינו
console.log("סטטוס זמינות מעודכן:", library[0]?.available);

function renderBooks(): void {
    const container = document.getElementById('library-display');
    if (container) {
        container.innerHTML = library.map(book => `
            <div class="book-card">
                <h3>${book.title}</h3>
                <p>סופר: ${book.author}</p>
                <p>ז'אנר: ${book.genre}</p>
                <p>זמין: ${book.available ? '✅' : '❌'}</p>
            </div>
        `).join('');
    }
}

// קריאה לפונקציה אחרי הוספת הספרים
renderBooks();
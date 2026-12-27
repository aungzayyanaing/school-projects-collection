// 📚 Library Management System — Java
// Compile & run:  javac Library.java && java Library
import java.util.ArrayList;
import java.util.List;

class Book {
    private final int id;
    private final String title;
    private final String author;
    private boolean borrowed;

    Book(int id, String title, String author) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.borrowed = false;
    }

    int getId() { return id; }
    boolean isBorrowed() { return borrowed; }
    void setBorrowed(boolean borrowed) { this.borrowed = borrowed; }

    @Override
    public String toString() {
        return String.format("[%d] %-28s by %-18s %s",
                id, title, author, borrowed ? "🔴 Borrowed" : "🟢 Available");
    }
}

public class Library {
    private final List<Book> books = new ArrayList<>();

    void addBook(String title, String author) {
        if (title == null || title.isBlank() || author == null || author.isBlank()) return;
        books.add(new Book(books.size() + 1, title, author));
    }

    void borrow(int id) {
        for (Book book : books) {
            if (book.getId() == id) {
                if (book.isBorrowed()) {
                    System.out.println("⚠️  Already borrowed.");
                } else {
                    book.setBorrowed(true);
                    System.out.println("✅ Borrowed: " + book);
                }
                return;
            }
        }
        System.out.println("❌ Book not found.");
    }

    void returnBook(int id) {
        for (Book book : books) {
            if (book.getId() == id) {
                if (!book.isBorrowed()) {
                    System.out.println("This book was not borrowed.");
                    return;
                }
                book.setBorrowed(false);
                System.out.println("↩️  Returned: " + book);
                return;
            }
        }
        System.out.println("❌ Book not found.");
    }

    void listBooks() {
        System.out.println("\n📚 Library Catalogue");
        books.forEach(System.out::println);
    }

    public static void main(String[] args) {
        if (args.length > 0) {
            System.err.println("Usage: java Library");
            System.exit(1);
        }

        Library library = new Library();
        library.addBook("Clean Code", "Robert C. Martin");
        library.addBook("The Pragmatic Programmer", "Hunt & Thomas");
        library.addBook("Introduction to Algorithms", "CLRS");
        library.listBooks();
        library.borrow(2);
        library.borrow(2);
        library.returnBook(2);
        library.listBooks();
    }
}

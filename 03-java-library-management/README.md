# 📚 Library Management System

<img src="https://skillicons.dev/icons?i=java" alt="Java" width="48" />

Manage a small library: add books, borrow, return and list the catalogue.

## ▶️ How to run

```bash
javac Library.java && java Library
```

## 🪜 Step by step — how it works

1. A `Book` class holds id, title, author and borrowed status.
2. The `Library` class keeps all books in an `ArrayList`.
3. `borrow(id)` marks a book borrowed and blocks double-borrowing.
4. `returnBook(id)` makes it available again.
5. `listBooks()` prints the catalogue with 🟢/🔴 status.

## 📁 File

- `Library.java` — the whole project in one clean file.

---

⬅️ Back to [School Projects Collection](../README.md)

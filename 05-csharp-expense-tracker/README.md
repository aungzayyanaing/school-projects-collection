# 💸 Expense Tracker

<img src="https://skillicons.dev/icons?i=cs" alt="C#" width="48" />

Track daily expenses, group them by category and find the biggest spend.

## ▶️ How to run

```bash
dotnet run
```

## 🪜 Step by step — how it works

1. Expenses are stored as `record` objects (category, note, amount).
2. LINQ `GroupBy` totals each category.
3. `Sum` gives the grand total.
4. `MaxBy` finds the biggest single expense.
5. Results print as a clean table in Ks.

## 📁 File

- `Program.cs` — the whole project in one clean file.

---

⬅️ Back to [School Projects Collection](../README.md)

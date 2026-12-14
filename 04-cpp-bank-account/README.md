# 🏦 Bank Account System

<img src="https://skillicons.dev/icons?i=cpp" alt="C++" width="48" />

A bank account class with deposit, withdraw, balance checks and a statement.

## ▶️ How to run

```bash
g++ -std=c++17 main.cpp -o bank && ./bank
```

## 🪜 Step by step — how it works

1. The `BankAccount` class stores owner, balance and transaction history.
2. `deposit()` rejects invalid amounts.
3. `withdraw()` denies amounts above the balance.
4. Every transaction is recorded.
5. `statement()` prints the full history and final balance.

## 📁 File

- `main.cpp` — the whole project in one clean file.

---

⬅️ Back to [School Projects Collection](../README.md)

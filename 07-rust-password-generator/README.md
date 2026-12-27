# 🔐 Password Generator

<img src="https://skillicons.dev/icons?i=rust" alt="Rust" width="48" />

Generate a strong random password of any length from 6 to 64.

## ▶️ How to run

```bash
rustc main.rs -o pwgen && ./pwgen 16
```

## 🪜 Step by step — how it works

1. Length comes from the command line (default 16, clamped 6–64).
2. A xorshift64 generator is seeded from operating-system randomness.
3. Characters are picked from letters, digits and symbols.
4. The password is built with an iterator and printed.

## 📁 File

- `main.rs` — the whole project in one clean file.

---

⬅️ Back to [School Projects Collection](../README.md)

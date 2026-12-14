# 🌤️ Weather CLI

<img src="https://skillicons.dev/icons?i=go" alt="Go" width="48" />

Type a Myanmar city name and get temperature, condition and humidity.

## ▶️ How to run

```bash
go run main.go Yangon
```

## 🪜 Step by step — how it works

1. City weather data lives in a Go `map`.
2. The program reads the city name from command-line arguments.
3. It looks the city up (case-insensitive).
4. Unknown cities get a friendly error with suggestions.
5. Temperature prints in both °C and °F.

## 📁 File

- `main.go` — the whole project in one clean file.

---

⬅️ Back to [School Projects Collection](../README.md)

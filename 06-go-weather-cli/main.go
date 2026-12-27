// 🌤️ Weather CLI — Go
// Run:  go run main.go Yangon
package main

import (
	"fmt"
	"math"
	"os"
	"strings"
)

type Weather struct {
	City      string
	TempC     int
	Condition string
	Humidity  int
}

var data = map[string]Weather{
	"yangon":    {"Yangon", 33, "☀️ Sunny", 70},
	"mandalay":  {"Mandalay", 36, "🌤️ Partly cloudy", 45},
	"naypyidaw": {"Naypyidaw", 34, "⛈️ Thunderstorms", 80},
	"bagan":     {"Bagan", 37, "☀️ Sunny", 35},
	"taunggyi":  {"Taunggyi", 24, "🌥️ Cloudy", 60},
}

func main() {
	if len(os.Args) > 2 {
		fmt.Fprintln(os.Stderr, "Usage: go run main.go [city]")
		os.Exit(1)
	}
	city := "yangon"
	if len(os.Args) > 1 {
		city = strings.ToLower(strings.TrimSpace(os.Args[1]))
	}
	w, ok := data[city]
	if !ok {
		fmt.Fprintf(os.Stderr, "❌ No data for %q. Try: Yangon, Mandalay, Naypyidaw, Bagan, Taunggyi\n", city)
		os.Exit(1)
	}
	fmt.Printf("🌤️ Weather in %s\n", w.City)
	fmt.Printf("   Temperature : %d°C (%d°F)\n", w.TempC, int(math.Round(float64(w.TempC)*9/5 + 32)))
	fmt.Printf("   Condition   : %s\n", w.Condition)
	fmt.Printf("   Humidity    : %d%%\n", w.Humidity)
}

// 💸 Expense Tracker — C#
// Run:  dotnet new console -o . --force && dotnet run
// (or paste into any C# console project)
using System;
using System.Collections.Generic;
using System.Linq;

record Expense(string Category, string Note, decimal Amount);

class Program
{
    static void Main(string[] args)
    {
        if (args.Length > 0)
        {
            Console.Error.WriteLine("Usage: dotnet run");
            Environment.Exit(1);
        }

        var expenses = new List<Expense>
        {
            new("Food", "Lunch", 6500m),
            new("Transport", "Bus fare", 1000m),
            new("Food", "Coffee", 3500m),
            new("Study", "Notebook", 2500m),
            new("Transport", "Taxi", 8000m),
        };

        Console.WriteLine("💸 Expense Tracker\n");
        foreach (var e in expenses)
            Console.WriteLine($"  {e.Category,-10} {e.Note,-12} {e.Amount,8:N0} Ks");

        Console.WriteLine("\n📊 By category:");
        foreach (var group in expenses.GroupBy(e => e.Category))
            Console.WriteLine($"  {group.Key,-10} {group.Sum(e => e.Amount),8:N0} Ks");

        Console.WriteLine($"\n🧾 Total spent: {expenses.Sum(e => e.Amount):N0} Ks");
        Console.WriteLine($"📌 Biggest expense: {expenses.MaxBy(e => e.Amount)}");
    }
}

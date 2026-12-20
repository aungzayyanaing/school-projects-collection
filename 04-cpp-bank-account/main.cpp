// 🏦 Bank Account System — C++
// Compile & run:  g++ -std=c++17 main.cpp -o bank && ./bank
#include <cmath>
#include <iostream>
#include <string>
#include <vector>

class BankAccount {
private:
    std::string owner;
    double balance;
    std::vector<std::string> history;

public:
    BankAccount(std::string owner, double opening)
        : owner(std::move(owner)), balance(opening) {
        if (!std::isfinite(balance) || balance < 0) {
            std::cout << "⚠️  Invalid opening balance; starting at 0 Ks\n";
            balance = 0;
        }
        history.push_back("Opened account: " + std::to_string(balance));
    }

    void deposit(double amount) {
        if (!std::isfinite(amount) || amount <= 0) { std::cout << "⚠️  Invalid amount.\n"; return; }
        balance += amount;
        history.push_back("Deposit: +" + std::to_string(amount));
        std::cout << "✅ Deposited " << amount << " Ks\n";
    }

    void withdraw(double amount) {
        if (!std::isfinite(amount) || amount <= 0 || amount > balance) {
            std::cout << "❌ Withdrawal denied (balance: " << balance << " Ks)\n";
            return;
        }
        balance -= amount;
        history.push_back("Withdraw: -" + std::to_string(amount));
        std::cout << "✅ Withdrew " << amount << " Ks\n";
    }

    void statement() const {
        std::cout << "\n🧾 Statement — " << owner << "\n";
        for (const auto& line : history) std::cout << "  " << line << "\n";
        std::cout << "  Balance: " << balance << " Ks\n";
    }
};

int main(int argc, char* argv[]) {
        if (argc > 1) {
            std::cerr << "Usage: ./bank\n";
            return 1;
        }
        BankAccount account("Aung", 100000);
        account.deposit(50000);
        account.withdraw(30000);
        account.withdraw(999999);
        account.statement();
        return 0;
}

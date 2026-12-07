public class BankAccount {
    private final String owner;
    private int balance;

    BankAccount(String owner, int openingBalance) {
        if (openingBalance < 0) {
            throw new IllegalArgumentException("saldo awal tidak boleh negatif");
        }
        this.owner = owner;
        this.balance = openingBalance;
    }

    void deposit(int amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("jumlah setoran harus positif");
        }
        balance += amount;
    }

    void withdraw(int amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("jumlah penarikan harus positif");
        }
        if (amount > balance) {
            throw new IllegalStateException("saldo tidak cukup");
        }
        balance -= amount;
    }

    int balance() {
        return balance;
    }
}

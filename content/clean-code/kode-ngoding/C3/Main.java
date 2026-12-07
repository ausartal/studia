public class Main {
    public static void main(String[] args) {
        BankAccount account = new BankAccount("Rina", 100000);
        account.deposit(50000);
        System.out.println(account.balance());
        try {
            account.withdraw(200000);
        } catch (IllegalStateException e) {
            System.out.println("Ditolak: " + e.getMessage());
        }
        try {
            account.deposit(-10);
        } catch (IllegalArgumentException e) {
            System.out.println("Ditolak: " + e.getMessage());
        }
        account.withdraw(30000);
        System.out.println(account.balance());
        try {
            new BankAccount("Budi", -1);
        } catch (IllegalArgumentException e) {
            System.out.println("Ditolak: " + e.getMessage());
        }
    }
}

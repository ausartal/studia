public class Main {
    public static void main(String[] args) {
        CashierService cashier = new CashierService();

        Order first = new Order(1, new EWalletPayment("OVO-081"), new EmailChannel("rina@mail.com"));
        first.add(new Drink("Kopi Susu", 22000, 350));
        first.add(new Snack("Roti Bakar", 16000));

        Order second = new Order(2, new CardPayment("4421"), new ConsoleChannel());
        second.add(new Drink("Teh Tarik", 18000, 300));
        second.add(new Snack("Croissant", 20000));

        Order third = new Order(3, new CashPayment(50000), new ConsoleChannel());
        third.add(new Drink("Kopi Susu", 22000, 350));
        third.add(new Drink("Teh Tarik", 18000, 300));

        Order fourth = new Order(4, new CashPayment(15000), new ConsoleChannel());
        fourth.add(new Snack("Roti Bakar", 16000));

        for (Order order : new Order[] {first, second, third, fourth}) {
            try {
                System.out.println(cashier.checkout(order));
            } catch (IllegalStateException e) {
                System.out.println("GAGAL #" + order.id() + ": " + e.getMessage());
            }
        }
    }
}

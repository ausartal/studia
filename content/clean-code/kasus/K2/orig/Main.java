public class Main {
    public static void main(String[] args) {
        CashierService cashier = new CashierService(
                new PaymentProcessor(), new ConsoleReceipt(), new EmailReceipt());

        Order first = new Order(1, "EWALLET", 0, "OVO-081");
        first.add(new Drink("Kopi Susu", 22000, 350));
        first.add(new Snack("Roti Bakar", 16000));
        first.sendReceiptByEmail("rina@mail.com");

        Order second = new Order(2, "CARD", 0, "4421");
        second.add(new Drink("Teh Tarik", 18000, 300));
        second.add(new Snack("Croissant", 20000));

        Order third = new Order(3, "CASH", 50000, "-");
        third.add(new Drink("Kopi Susu", 22000, 350));
        third.add(new Drink("Teh Tarik", 18000, 300));

        Order fourth = new Order(4, "CASH", 15000, "-");
        fourth.add(new Snack("Roti Bakar", 16000));

        for (Order order : new Order[] {first, second, third, fourth}) {
            try {
                System.out.println(cashier.checkout(order));
            } catch (IllegalStateException | IllegalArgumentException e) {
                System.out.println("GAGAL #" + order.id() + ": " + e.getMessage());
            }
        }
    }
}

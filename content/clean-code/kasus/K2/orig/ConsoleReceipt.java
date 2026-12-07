public class ConsoleReceipt {
    String printReceipt(Order order) {
        StringBuilder names = new StringBuilder();
        for (Drink item : order.items()) {
            if (names.length() > 0) {
                names.append(", ");
            }
            names.append(item.name());
        }
        return "STRUK #" + order.id() + " | " + names + " | subtotal Rp" + order.total();
    }
}

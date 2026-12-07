public class PaymentProcessor {
    private int lastChange;

    String pay(Order order) {
        int due = amountDue(order);
        switch (order.paymentMethod()) {
            case "CASH":
                if (order.cashGiven() < due) {
                    throw new IllegalStateException("uang kurang");
                }
                lastChange = order.cashGiven() - due;
                return "Tunai Rp" + due;
            case "CARD":
                return "Kartu *" + order.reference() + " Rp" + due;
            case "EWALLET":
                return "E-wallet " + order.reference() + " Rp" + due;
            default:
                throw new IllegalArgumentException("Metode bayar tidak dikenal.");
        }
    }

    int amountDue(Order order) {
        int total = order.total();
        switch (order.paymentMethod()) {
            case "CASH":
                return total;
            case "CARD":
                return total + total * 2 / 100;
            case "EWALLET":
                return total - Math.min(5000, total / 10);
            default:
                throw new IllegalArgumentException("Metode bayar tidak dikenal.");
        }
    }

    String receiptNote() {
        return lastChange > 0 ? "Kembalian Rp" + lastChange : "";
    }
}

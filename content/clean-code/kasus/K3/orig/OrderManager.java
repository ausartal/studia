import java.util.ArrayList;
import java.util.List;

public class OrderManager {
    private final List<String> auditLog = new ArrayList<>();

    String checkout(Order order) {
        int subtotal = order.subtotal();

        int discount = 0;
        if (order.member()) {
            discount = subtotal * 5 / 100;
        }
        if (order.items().size() >= 3) {
            discount += 2000;
        }

        int tax = subtotal * 11 / 100;

        int shipping = 0;
        for (Product item : order.items()) {
            shipping += item.createDelivery().shippingCost();
        }

        int total = subtotal - discount + tax + shipping;

        List<String> lines = new ArrayList<>();
        lines.add("INVOICE #" + order.id());
        for (Product item : order.items()) {
            lines.add("- " + item.title() + " | Rp" + item.basePrice()
                    + " | " + item.createDelivery().describe());
        }
        lines.add("Diskon: Rp" + discount);
        lines.add("PPN 11%: Rp" + tax);
        lines.add("Ongkir: Rp" + shipping);
        lines.add("TOTAL: Rp" + total);

        auditLog.add("order " + order.id() + " total " + total);
        return String.join("\n", lines);
    }

    List<String> auditLog() {
        return auditLog;
    }
}

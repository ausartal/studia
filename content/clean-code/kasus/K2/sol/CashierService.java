import java.util.ArrayList;
import java.util.List;

public class CashierService {
    String checkout(Order order) {
        List<String> lines = new ArrayList<>();
        PaymentResult payment = order.pay();
        lines.add(payment.message());
        lines.addAll(order.kitchenTickets());
        if (payment.change() > 0) {
            lines.add("Kembalian Rp" + payment.change());
        }
        lines.add(order.sendReceipt());
        return String.join("\n", lines);
    }
}

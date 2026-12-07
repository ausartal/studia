import java.util.ArrayList;
import java.util.List;

public class CashierService {
    private final PaymentProcessor processor;
    private final ConsoleReceipt console;
    private final EmailReceipt email;

    CashierService(PaymentProcessor processor, ConsoleReceipt console, EmailReceipt email) {
        this.processor = processor;
        this.console = console;
        this.email = email;
    }

    String checkout(Order order) {
        List<String> lines = new ArrayList<>();
        lines.add(processor.pay(order));
        for (Drink item : order.items()) {
            if (!(item instanceof Snack)) {
                lines.add(item.brew());
            }
        }
        String note = processor.receiptNote();
        if (!note.isEmpty()) {
            lines.add(note);
        }
        if ("EMAIL".equals(order.receiptChannel())) {
            lines.add(email.mailReceipt(order.customerEmail(), order));
        } else {
            lines.add(console.printReceipt(order));
        }
        return String.join("\n", lines);
    }
}

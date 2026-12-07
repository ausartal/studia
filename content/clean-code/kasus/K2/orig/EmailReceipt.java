import java.util.ArrayList;
import java.util.List;

public class EmailReceipt {
    String mailReceipt(String address, Order order) {
        List<String> names = new ArrayList<>();
        for (Drink item : order.items()) {
            names.add(item.name());
        }
        return "Email ke " + address + " | STRUK #" + order.id()
                + " | " + String.join(", ", names) + " | subtotal Rp" + order.total();
    }
}

import java.util.ArrayList;
import java.util.List;

public class Order {
    private final int id;
    private final PaymentMethod paymentMethod;
    private final ReceiptChannel receiptChannel;
    private final List<MenuItem> items = new ArrayList<>();

    Order(int id, PaymentMethod paymentMethod, ReceiptChannel receiptChannel) {
        this.id = id;
        this.paymentMethod = paymentMethod;
        this.receiptChannel = receiptChannel;
    }

    void add(MenuItem item) {
        items.add(item);
    }

    int id() {
        return id;
    }

    int total() {
        int sum = 0;
        for (MenuItem item : items) {
            sum += item.price();
        }
        return sum;
    }

    PaymentResult pay() {
        return paymentMethod.pay(paymentMethod.amountDue(total()));
    }

    List<String> kitchenTickets() {
        List<String> tickets = new ArrayList<>();
        for (MenuItem item : items) {
            item.kitchenTicket().ifPresent(tickets::add);
        }
        return tickets;
    }

    String sendReceipt() {
        return receiptChannel.send(receiptText());
    }

    private String receiptText() {
        List<String> names = new ArrayList<>();
        for (MenuItem item : items) {
            names.add(item.name());
        }
        return "STRUK #" + id + " | " + String.join(", ", names) + " | subtotal Rp" + total();
    }
}

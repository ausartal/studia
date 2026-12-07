import java.util.ArrayList;
import java.util.List;

public class Order {
    private final int id;
    private final String paymentMethod;
    private final int cashGiven;
    private final String reference;
    private final List<Drink> items = new ArrayList<>();
    private String receiptChannel = "CONSOLE";
    private String customerEmail;

    Order(int id, String paymentMethod, int cashGiven, String reference) {
        this.id = id;
        this.paymentMethod = paymentMethod;
        this.cashGiven = cashGiven;
        this.reference = reference;
    }

    void add(Drink item) {
        items.add(item);
    }

    void sendReceiptByEmail(String email) {
        receiptChannel = "EMAIL";
        customerEmail = email;
    }

    int total() {
        int sum = 0;
        for (Drink item : items) {
            sum += item.price();
        }
        return sum;
    }

    int id() {
        return id;
    }

    String paymentMethod() {
        return paymentMethod;
    }

    int cashGiven() {
        return cashGiven;
    }

    String reference() {
        return reference;
    }

    List<Drink> items() {
        return items;
    }

    String receiptChannel() {
        return receiptChannel;
    }

    String customerEmail() {
        return customerEmail;
    }
}

import java.util.ArrayList;
import java.util.List;

public class Order {
    private final int id;
    private final boolean member;
    private final List<Product> items = new ArrayList<>();

    Order(int id, boolean member) {
        this.id = id;
        this.member = member;
    }

    void add(Product product) {
        items.add(product);
    }

    int id() {
        return id;
    }

    boolean member() {
        return member;
    }

    List<Product> items() {
        return items;
    }

    int itemCount() {
        return items.size();
    }

    int subtotal() {
        int sum = 0;
        for (Product item : items) {
            sum += item.basePrice();
        }
        return sum;
    }

    int shippingTotal() {
        int sum = 0;
        for (Product item : items) {
            sum += item.shippingCost();
        }
        return sum;
    }
}

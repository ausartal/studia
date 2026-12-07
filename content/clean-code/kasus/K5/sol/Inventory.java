import java.util.ArrayList;
import java.util.List;

public class Inventory {
    private final List<Item> items = new ArrayList<>();

    void add(Item item) {
        items.add(item);
    }

    int totalValue() {
        int total = 0;
        for (Item item : items) {
            total += item.value();
        }
        return total;
    }

    List<Item> lowStockItems() {
        List<Item> low = new ArrayList<>();
        for (Item item : items) {
            if (item.isLow()) {
                low.add(item);
            }
        }
        return low;
    }

    List<Item> items() {
        return items;
    }
}

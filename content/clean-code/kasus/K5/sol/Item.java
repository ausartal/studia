public class Item {
    private static final int LOW_STOCK_LIMIT = 5;
    private final String name;
    private final int price;
    private int quantity;

    Item(String name, int price, int quantity) {
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    String name() {
        return name;
    }

    int quantity() {
        return quantity;
    }

    int value() {
        return price * quantity;
    }

    boolean isLow() {
        return quantity < LOW_STOCK_LIMIT;
    }

    void restock(int amount) {
        quantity += amount;
    }
}

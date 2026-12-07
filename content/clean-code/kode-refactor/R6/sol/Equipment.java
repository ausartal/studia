public class Equipment {
    private static final int LOW_LIMIT = 3;
    private final String name;
    private int stock;

    Equipment(String name, int stock) {
        this.name = name;
        this.stock = stock;
    }

    String name() {
        return name;
    }

    int stock() {
        return stock;
    }

    boolean isLow() {
        return stock < LOW_LIMIT;
    }

    boolean borrow(int amount) {
        if (stock < amount) {
            return false;
        }
        stock -= amount;
        return true;
    }
}

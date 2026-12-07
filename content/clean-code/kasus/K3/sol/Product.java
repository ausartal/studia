public abstract class Product {
    private final String title;
    private final int basePrice;

    Product(String title, int basePrice) {
        this.title = title;
        this.basePrice = basePrice;
    }

    String title() {
        return title;
    }

    int basePrice() {
        return basePrice;
    }

    abstract int shippingCost();

    abstract String deliveryLabel();
}

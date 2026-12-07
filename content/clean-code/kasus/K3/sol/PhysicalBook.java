public class PhysicalBook extends Product {
    private static final int BASE_SHIPPING = 9000;
    private static final int PER_HALF_KILO = 3000;
    private static final int HALF_KILO_GRAM = 500;
    private final int weightGram;

    PhysicalBook(String title, int basePrice, int weightGram) {
        super(title, basePrice);
        this.weightGram = weightGram;
    }

    @Override
    int shippingCost() {
        return BASE_SHIPPING + (weightGram / HALF_KILO_GRAM) * PER_HALF_KILO;
    }

    @Override
    String deliveryLabel() {
        return "Kirim paket " + title();
    }
}

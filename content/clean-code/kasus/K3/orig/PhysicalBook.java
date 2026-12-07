public class PhysicalBook extends Product {
    private final int weightGram;

    PhysicalBook(String title, int basePrice, int weightGram) {
        super(title, basePrice);
        this.weightGram = weightGram;
    }

    int weightGram() {
        return weightGram;
    }

    @Override
    Delivery createDelivery() {
        return new PhysicalDelivery(this);
    }
}

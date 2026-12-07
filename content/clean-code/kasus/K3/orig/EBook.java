public class EBook extends Product {
    EBook(String title, int basePrice) {
        super(title, basePrice);
    }

    @Override
    Delivery createDelivery() {
        return new DigitalDelivery(this);
    }
}

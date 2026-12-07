public class DigitalDelivery extends Delivery {
    private final EBook book;

    DigitalDelivery(EBook book) {
        this.book = book;
    }

    @Override
    int shippingCost() {
        return 0;
    }

    @Override
    String describe() {
        return "Kirim tautan unduh " + book.title();
    }
}

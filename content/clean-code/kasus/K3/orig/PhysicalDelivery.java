public class PhysicalDelivery extends Delivery {
    private final PhysicalBook book;

    PhysicalDelivery(PhysicalBook book) {
        this.book = book;
    }

    @Override
    int shippingCost() {
        return 9000 + (book.weightGram() / 500) * 3000;
    }

    @Override
    String describe() {
        return "Kirim paket " + book.title();
    }
}

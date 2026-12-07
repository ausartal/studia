public class EBook extends Product {
    EBook(String title, int basePrice) {
        super(title, basePrice);
    }

    @Override
    int shippingCost() {
        return 0;
    }

    @Override
    String deliveryLabel() {
        return "Kirim tautan unduh " + title();
    }
}

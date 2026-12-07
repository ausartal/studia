public class CartPreview {
    private final TaxPolicy taxes;

    CartPreview(TaxPolicy taxes) {
        this.taxes = taxes;
    }

    String estimate(Order order) {
        int subtotal = order.subtotal();
        return "Estimasi keranjang #" + order.id() + ": Rp" + (subtotal + taxes.taxOn(subtotal));
    }
}

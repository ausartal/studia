public class CartPreview {
    String estimate(Order order) {
        int subtotal = order.subtotal();
        int tax = subtotal * 11 / 100;
        return "Estimasi keranjang #" + order.id() + ": Rp" + (subtotal + tax);
    }
}

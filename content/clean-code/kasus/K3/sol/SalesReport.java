import java.util.List;

public class SalesReport {
    private final TaxPolicy taxes;

    SalesReport(TaxPolicy taxes) {
        this.taxes = taxes;
    }

    String summary(List<Order> orders) {
        int collected = 0;
        for (Order order : orders) {
            collected += taxes.taxOn(order.subtotal());
        }
        return "Laporan: " + orders.size() + " pesanan, PPN terkumpul Rp" + collected;
    }
}

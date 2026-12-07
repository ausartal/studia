import java.util.List;

public class SalesReport {
    String summary(List<Order> orders) {
        int collected = 0;
        for (Order order : orders) {
            collected += order.subtotal() * 11 / 100;
        }
        return "Laporan: " + orders.size() + " pesanan, PPN terkumpul Rp" + collected;
    }
}

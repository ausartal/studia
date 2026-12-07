import java.util.List;

public class Report {
    String summary(List<Integer> subtotals) {
        int tax = 0;
        int service = 0;
        for (int subtotal : subtotals) {
            tax += subtotal * 10 / 100;
            service += subtotal * 5 / 100;
        }
        return "Pajak Rp" + tax + ", layanan Rp" + service;
    }
}

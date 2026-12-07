import java.util.List;

public class Report {
    private final ChargePolicy charges;

    Report(ChargePolicy charges) {
        this.charges = charges;
    }

    String summary(List<Integer> subtotals) {
        int tax = 0;
        int service = 0;
        for (int subtotal : subtotals) {
            tax += charges.tax(subtotal);
            service += charges.service(subtotal);
        }
        return "Pajak Rp" + tax + ", layanan Rp" + service;
    }
}

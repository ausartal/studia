import java.util.ArrayList;
import java.util.List;

public class InvoiceFormatter {
    String format(Order order, PriceBreakdown price) {
        List<String> lines = new ArrayList<>();
        lines.add("INVOICE #" + order.id());
        for (Product item : order.items()) {
            lines.add("- " + item.title() + " | Rp" + item.basePrice() + " | " + item.deliveryLabel());
        }
        lines.add("Diskon: Rp" + price.discount());
        lines.add("PPN " + TaxPolicy.RATE_PERCENT + "%: Rp" + price.tax());
        lines.add("Ongkir: Rp" + price.shipping());
        lines.add("TOTAL: Rp" + price.total());
        return String.join("\n", lines);
    }
}

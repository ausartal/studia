public class OrderManager {
    private final TaxPolicy taxes;
    private final DiscountPolicy discounts;
    private final InvoiceFormatter invoices;
    private final AuditLog log;

    OrderManager(TaxPolicy taxes, DiscountPolicy discounts, InvoiceFormatter invoices, AuditLog log) {
        this.taxes = taxes;
        this.discounts = discounts;
        this.invoices = invoices;
        this.log = log;
    }

    String checkout(Order order) {
        PriceBreakdown price = new PriceBreakdown(
                order.subtotal(),
                discounts.discountFor(order),
                taxes.taxOn(order.subtotal()),
                order.shippingTotal());
        log.recordOrder(order.id(), price.total());
        return invoices.format(order, price);
    }
}

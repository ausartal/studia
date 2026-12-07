public class DiscountPolicy {
    private static final int MEMBER_PERCENT = 5;
    private static final int BULK_MIN_ITEMS = 3;
    private static final int BULK_DISCOUNT = 2000;

    int discountFor(Order order) {
        int discount = 0;
        if (order.member()) {
            discount = order.subtotal() * MEMBER_PERCENT / 100;
        }
        if (order.itemCount() >= BULK_MIN_ITEMS) {
            discount += BULK_DISCOUNT;
        }
        return discount;
    }
}

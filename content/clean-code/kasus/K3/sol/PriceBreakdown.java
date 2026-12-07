public record PriceBreakdown(int subtotal, int discount, int tax, int shipping) {
    int total() {
        return subtotal - discount + tax + shipping;
    }
}

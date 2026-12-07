public class FlatDiscount implements Discount {
    private final int off;
    private final int minimum;

    FlatDiscount(int off, int minimum) {
        this.off = off;
        this.minimum = minimum;
    }

    @Override
    public int apply(int amount) {
        return amount >= minimum ? amount - off : amount;
    }
}

public class PercentDiscount implements Discount {
    private final int percent;

    PercentDiscount(int percent) {
        this.percent = percent;
    }

    @Override
    public int apply(int amount) {
        return amount - amount * percent / 100;
    }
}

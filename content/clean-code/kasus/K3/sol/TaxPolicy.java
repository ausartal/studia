public class TaxPolicy {
    static final int RATE_PERCENT = 11;

    int taxOn(int amount) {
        return amount * RATE_PERCENT / 100;
    }
}

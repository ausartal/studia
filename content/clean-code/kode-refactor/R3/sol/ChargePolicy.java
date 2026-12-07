public class ChargePolicy {
    private static final int TAX_PERCENT = 10;
    private static final int SERVICE_PERCENT = 5;

    int tax(int amount) {
        return amount * TAX_PERCENT / 100;
    }

    int service(int amount) {
        return amount * SERVICE_PERCENT / 100;
    }

    int withCharges(int amount) {
        return amount + tax(amount) + service(amount);
    }
}

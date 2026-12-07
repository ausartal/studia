public class EWalletPayment implements PaymentMethod {
    private static final int MAX_CASHBACK = 5000;
    private final String walletId;

    EWalletPayment(String walletId) {
        this.walletId = walletId;
    }

    @Override
    public int amountDue(int total) {
        return total - Math.min(MAX_CASHBACK, total / 10);
    }

    @Override
    public PaymentResult pay(int due) {
        return new PaymentResult("E-wallet " + walletId + " Rp" + due, 0);
    }
}

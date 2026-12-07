public class CashPayment implements PaymentMethod {
    private final int cashGiven;

    CashPayment(int cashGiven) {
        this.cashGiven = cashGiven;
    }

    @Override
    public int amountDue(int total) {
        return total;
    }

    @Override
    public PaymentResult pay(int due) {
        if (cashGiven < due) {
            throw new IllegalStateException("uang kurang");
        }
        return new PaymentResult("Tunai Rp" + due, cashGiven - due);
    }
}

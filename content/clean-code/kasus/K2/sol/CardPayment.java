public class CardPayment implements PaymentMethod {
    private static final int FEE_PERCENT = 2;
    private final String lastDigits;

    CardPayment(String lastDigits) {
        this.lastDigits = lastDigits;
    }

    @Override
    public int amountDue(int total) {
        return total + total * FEE_PERCENT / 100;
    }

    @Override
    public PaymentResult pay(int due) {
        return new PaymentResult("Kartu *" + lastDigits + " Rp" + due, 0);
    }
}

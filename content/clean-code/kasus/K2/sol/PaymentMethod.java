public interface PaymentMethod {
    int amountDue(int total);

    PaymentResult pay(int due);
}

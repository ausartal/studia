public class Invoice {
    private final ChargePolicy charges;

    Invoice(ChargePolicy charges) {
        this.charges = charges;
    }

    int total(int subtotal) {
        return charges.withCharges(subtotal);
    }
}

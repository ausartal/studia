public class Receipt {
    private final ChargePolicy charges;

    Receipt(ChargePolicy charges) {
        this.charges = charges;
    }

    String line(String item, int price) {
        return item + ": Rp" + charges.withCharges(price);
    }
}

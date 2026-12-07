import java.util.List;

public class Main {
    public static void main(String[] args) {
        ChargePolicy charges = new ChargePolicy();
        System.out.println(new Invoice(charges).total(200000));
        System.out.println(new Receipt(charges).line("Nasi Goreng", 30000));
        System.out.println(new Report(charges).summary(List.of(200000, 50000, 125000)));
    }
}

import java.util.List;

public class Main {
    public static void main(String[] args) {
        System.out.println(new Invoice().total(200000));
        System.out.println(new Receipt().line("Nasi Goreng", 30000));
        System.out.println(new Report().summary(List.of(200000, 50000, 125000)));
    }
}

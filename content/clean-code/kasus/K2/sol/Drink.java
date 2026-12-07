import java.util.Optional;

public class Drink extends MenuItem {
    private final int sizeMl;

    Drink(String name, int price, int sizeMl) {
        super(name, price);
        this.sizeMl = sizeMl;
    }

    @Override
    Optional<String> kitchenTicket() {
        return Optional.of("Seduh " + name() + " " + sizeMl + "ml");
    }
}

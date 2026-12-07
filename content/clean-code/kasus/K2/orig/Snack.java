public class Snack extends Drink {
    Snack(String name, int price) {
        super(name, price, 0);
    }

    @Override
    String brew() {
        throw new UnsupportedOperationException("Camilan tidak diseduh.");
    }
}

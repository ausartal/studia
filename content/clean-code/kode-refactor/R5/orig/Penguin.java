public class Penguin extends Bird {
    Penguin(String name) {
        super(name);
    }

    @Override
    String fly() {
        throw new UnsupportedOperationException("Pinguin tidak bisa terbang");
    }

    String swim() {
        return name() + " berenang";
    }
}

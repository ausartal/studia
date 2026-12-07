public class Penguin extends Bird {
    Penguin(String name) {
        super(name);
    }

    String swim() {
        return name() + " berenang";
    }

    @Override
    String show() {
        return swim();
    }
}

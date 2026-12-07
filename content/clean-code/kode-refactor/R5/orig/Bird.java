public class Bird {
    private final String name;

    Bird(String name) {
        this.name = name;
    }

    String name() {
        return name;
    }

    String fly() {
        return name + " terbang";
    }
}

public abstract class Bird {
    private final String name;

    Bird(String name) {
        this.name = name;
    }

    String name() {
        return name;
    }

    abstract String show();
}

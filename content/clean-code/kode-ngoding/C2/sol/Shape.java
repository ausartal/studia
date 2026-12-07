public abstract class Shape {
    private final String name;

    Shape(String name) {
        this.name = name;
    }

    String name() {
        return name;
    }

    abstract double area();

    String describe() {
        return name + " luas " + String.format("%.2f", area());
    }
}

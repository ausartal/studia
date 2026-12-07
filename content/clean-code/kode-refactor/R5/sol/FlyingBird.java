public abstract class FlyingBird extends Bird {
    FlyingBird(String name) {
        super(name);
    }

    String fly() {
        return name() + " terbang";
    }

    @Override
    String show() {
        return fly();
    }
}

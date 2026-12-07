public class Drink {
    protected final String name;
    protected final int price;
    protected final int sizeMl;

    Drink(String name, int price, int sizeMl) {
        this.name = name;
        this.price = price;
        this.sizeMl = sizeMl;
    }

    String name() {
        return name;
    }

    int price() {
        return price;
    }

    int sizeMl() {
        return sizeMl;
    }

    String brew() {
        return "Seduh " + name + " " + sizeMl + "ml";
    }
}

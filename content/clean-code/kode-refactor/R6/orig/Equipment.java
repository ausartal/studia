public class Equipment {
    private String name;
    private int stock;

    Equipment(String name, int stock) {
        this.name = name;
        this.stock = stock;
    }

    String getName() {
        return name;
    }

    void setName(String name) {
        this.name = name;
    }

    int getStock() {
        return stock;
    }

    void setStock(int stock) {
        this.stock = stock;
    }
}

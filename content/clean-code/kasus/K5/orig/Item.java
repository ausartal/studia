public class Item {
    private String name;
    private int price;
    private int qty;

    Item(String name, int price, int qty) {
        this.name = name;
        this.price = price;
        this.qty = qty;
    }

    String getName() {
        return name;
    }

    void setName(String name) {
        this.name = name;
    }

    int getPrice() {
        return price;
    }

    void setPrice(int price) {
        this.price = price;
    }

    int getQty() {
        return qty;
    }

    void setQty(int qty) {
        this.qty = qty;
    }
}

import java.util.ArrayList;
import java.util.List;

public class StockService {
    private final List<Item> items = new ArrayList<>();
    private String lastRun;

    void add(Item i) {
        items.add(i);
    }

    // menghitung total nilai semua barang di gudang
    int tv() {
        int t = 0;
        for (Item i : items) {
            t += i.getPrice() * i.getQty();
        }
        return t;
    }

    // true kalau stok kurang dari 5
    boolean f(Item i) {
        return i.getQty() < 5;
    }

    // menambah stok barang
    void restock(Item item, int amount, String note) {
        item.setQty(item.getQty() + amount);
    }

    List<Item> items() {
        return items;
    }
}

import java.util.ArrayList;
import java.util.List;

public class StockExporter {
    String export(List<Item> items) {
        List<String> lines = new ArrayList<>();
        for (Item item : items) {
            lines.add(item.name() + " x" + item.quantity());
        }
        return String.join("\n", lines);
    }
}

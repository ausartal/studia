import java.util.ArrayList;
import java.util.List;

public class TextExporter extends Exporter {
    @Override
    String export(List<Item> items, String currency) {
        List<String> lines = new ArrayList<>();
        for (Item i : items) {
            lines.add(i.getName() + " x" + i.getQty());
        }
        return String.join("\n", lines);
    }
}

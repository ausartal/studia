import java.util.ArrayList;
import java.util.List;

public class TextReporter extends Reporter {
    @Override
    String render(List<Equipment> items, boolean color) {
        List<String> lines = new ArrayList<>();
        for (Equipment e : items) {
            String line = Formatter.wrap(e.getName()) + " " + e.getStock();
            if (e.getStock() < 3) {
                line += " !";
            }
            lines.add(line);
        }
        return String.join("\n", lines);
    }
}

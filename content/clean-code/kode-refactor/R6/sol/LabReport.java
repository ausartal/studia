import java.util.ArrayList;
import java.util.List;

public class LabReport {
    String render(List<Equipment> items) {
        List<String> lines = new ArrayList<>();
        for (Equipment item : items) {
            String line = "[" + item.name() + "] " + item.stock();
            if (item.isLow()) {
                line += " !";
            }
            lines.add(line);
        }
        return String.join("\n", lines);
    }
}

import java.util.ArrayList;
import java.util.List;

public class Zoo {
    String showTime(List<Bird> birds) {
        List<String> lines = new ArrayList<>();
        for (Bird bird : birds) {
            lines.add(bird.show());
        }
        return String.join("\n", lines);
    }

    String dailyReport(List<Bird> birds, int gramsEach) {
        int total = 0;
        List<String> lines = new ArrayList<>();
        for (Bird bird : birds) {
            total += gramsEach;
            lines.add(bird.name() + " " + gramsEach + " g");
        }
        lines.add("Total pakan " + total + " g");
        return String.join("\n", lines);
    }
}

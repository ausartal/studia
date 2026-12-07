import java.util.ArrayList;
import java.util.List;

public class Zoo {
    private int running;

    String showTime(List<Bird> birds) {
        List<String> lines = new ArrayList<>();
        for (Bird bird : birds) {
            if (bird instanceof Penguin) {
                lines.add(((Penguin) bird).swim());
            } else {
                lines.add(bird.fly());
            }
        }
        return String.join("\n", lines);
    }

    String dailyReport(List<Bird> birds, int gramsEach) {
        running = 0;
        List<String> lines = new ArrayList<>();
        for (Bird bird : birds) {
            addPortion(gramsEach);
            lines.add(bird.name() + " " + gramsEach + " g");
        }
        lines.add("Total pakan " + running + " g");
        return String.join("\n", lines);
    }

    private void addPortion(int grams) {
        running += grams;
    }
}

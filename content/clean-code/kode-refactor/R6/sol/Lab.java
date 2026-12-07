import java.util.ArrayList;
import java.util.List;

public class Lab {
    private final List<Equipment> equipment = new ArrayList<>();

    void add(Equipment item) {
        equipment.add(item);
    }

    List<Equipment> lowStock() {
        List<Equipment> low = new ArrayList<>();
        for (Equipment item : equipment) {
            if (item.isLow()) {
                low.add(item);
            }
        }
        return low;
    }

    List<Equipment> all() {
        return equipment;
    }
}

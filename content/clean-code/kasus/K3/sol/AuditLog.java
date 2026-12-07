import java.util.ArrayList;
import java.util.List;

public class AuditLog {
    private final List<String> entries = new ArrayList<>();

    void recordOrder(int orderId, int total) {
        entries.add("order " + orderId + " total " + total);
    }

    List<String> entries() {
        return entries;
    }
}

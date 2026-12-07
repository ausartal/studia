import java.util.ArrayList;
import java.util.List;

public class NotificationOutbox {
    private final List<String> messages = new ArrayList<>();

    void emailTo(String address, String text) {
        messages.add("Email ke " + address + ": " + text);
    }

    List<String> messages() {
        return messages;
    }
}

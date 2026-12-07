import java.util.List;

public class AlertService {
    private final List<Notifier> notifiers;
    private int sent = 0;

    AlertService(List<Notifier> notifiers) {
        this.notifiers = notifiers;
    }

    void broadcast(String message) {
        for (Notifier notifier : notifiers) {
            System.out.println(notifier.notify(message));
            sent++;
        }
    }

    int sentCount() {
        return sent;
    }
}
